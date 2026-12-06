// Initialize map
const map = L.map('map').setView([20.5937, 78.9629], 5); // Default to India

// Initialize base maps
const streetMap = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 19,
    className: 'map-tiles'
});

const satelliteMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: 'Tiles &copy; Esri',
    maxZoom: 19
});

// Add default map
streetMap.addTo(map);

// Add layer control positioned on the left
const baseMaps = {
    "Street Map": streetMap,
    "Satellite View": satelliteMap
};
L.control.layers(baseMaps, null, { position: 'topleft' }).addTo(map);

// State
let indiaStatesLayer = null;
let threatZonesLayer = null;
let buildingsLayer = null;
let sourcePointLayer = null;
let threatZonesGeoJSON = null;
let currentZoneMetrics = null;
let currentCumulativeZones = null;
let lastFetchedBuildingsGeoJSON = null;
let overlapThreshold = 0; // 0 = Any (>0%), 0.25 = >=25%, 0.5 = >50%
let preferredOverpassEndpointIdx = 0;

// Load India States
fetch('INDIA/INDIA_STATES.geojson')
    .then(response => response.json())
    .then(data => {
        const isDay = document.body.classList.contains('day-mode');
        indiaStatesLayer = L.geoJSON(data, {
            style: {
                color: isDay ? '#334155' : '#ffffff',
                weight: 1,
                dashArray: '2, 5',
                fillOpacity: 0,
                opacity: isDay ? 0.55 : 0.7
            }
        }).addTo(map);
    })
    .catch(err => console.error('Error loading India states:', err));

// DOM Elements
const fileInput = document.getElementById('kml-upload');
const uploadText = document.getElementById('upload-text');
const chemicalCard = document.getElementById('chemical-card');
const chemicalNameEl = document.getElementById('chemical-name');
const loadingIndicator = document.getElementById('loading-indicator');
const loadingText = document.getElementById('loading-text');
const statusMessage = document.getElementById('status-message');
const countRed = document.getElementById('count-red');
const countOrange = document.getElementById('count-orange');
const countYellow = document.getElementById('count-yellow');
const distRed = document.getElementById('dist-red');
const distOrange = document.getElementById('dist-orange');
const distYellow = document.getElementById('dist-yellow');
const areaTotalRed = document.getElementById('area-total-red');
const areaTotalOrange = document.getElementById('area-total-orange');
const areaTotalYellow = document.getElementById('area-total-yellow');
const areaExclRed = document.getElementById('area-excl-red');
const areaExclOrange = document.getElementById('area-excl-orange');
const areaExclYellow = document.getElementById('area-excl-yellow');
const themeToggle = document.getElementById('theme-toggle');
const themeDayOption = themeToggle ? themeToggle.querySelector('.theme-day') : null;
const themeNightOption = themeToggle ? themeToggle.querySelector('.theme-night') : null;
const overlapThresholdGroup = document.getElementById('overlap-threshold-group');

if (overlapThresholdGroup) {
    overlapThresholdGroup.addEventListener('click', function (e) {
        const btn = e.target.closest('.precision-btn');
        if (!btn) return;
        const nextThreshold = parseFloat(btn.getAttribute('data-threshold'));
        if (!Number.isFinite(nextThreshold) || nextThreshold === overlapThreshold) return;

        overlapThreshold = nextThreshold;
        overlapThresholdGroup.querySelectorAll('.precision-btn').forEach(b => {
            b.classList.toggle('active', b === btn);
        });

        if (lastFetchedBuildingsGeoJSON && threatZonesGeoJSON) {
            analyzeImpact(lastFetchedBuildingsGeoJSON);
        }
    });
}

function applyTheme(mode) {
    const isDay = mode === 'day';
    document.body.classList.toggle('day-mode', isDay);

    if (themeToggle && themeDayOption && themeNightOption) {
        themeDayOption.classList.toggle('active', isDay);
        themeNightOption.classList.toggle('active', !isDay);
        themeToggle.setAttribute('aria-checked', String(isDay));
        themeToggle.setAttribute('title', isDay ? 'Switch to Night Mode' : 'Switch to Day Mode');
    }

    if (indiaStatesLayer) {
        indiaStatesLayer.setStyle({
            color: isDay ? '#334155' : '#ffffff',
            opacity: isDay ? 0.55 : 0.7
        });
    }
}

const savedTheme = localStorage.getItem('aloha-theme') === 'day' ? 'day' : 'night';
applyTheme(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', function () {
        const nextTheme = document.body.classList.contains('day-mode') ? 'night' : 'day';
        applyTheme(nextTheme);
        localStorage.setItem('aloha-theme', nextTheme);
    });
}

// Event Listeners
fileInput.addEventListener('change', handleFileUpload);

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    uploadText.textContent = file.name;
    statusMessage.textContent = '';
    resetChemicalDisplay();
    showLoading(true, 'Parsing KML...');

    const reader = new FileReader();
    reader.onload = function (e) {
        const kmlText = e.target.result;
        processKML(kmlText);
    };
    reader.readAsText(file);
}

function isConfidenceLineFeature(feature) {
    const name = feature.properties && feature.properties.name
        ? feature.properties.name.toLowerCase()
        : '';
    return name.includes('confidence line');
}

function getZoneColorKey(feature) {
    if (isConfidenceLineFeature(feature)) return null;
    const geomType = feature.geometry ? feature.geometry.type : '';
    if (geomType !== 'Polygon' && geomType !== 'MultiPolygon') return null;

    const name = feature.properties && feature.properties.name
        ? feature.properties.name.toLowerCase()
        : '';
    const styleUrl = (feature.properties && feature.properties.styleUrl ? feature.properties.styleUrl : '').toLowerCase();

    if (name.includes('red') || styleUrl.includes('red')) return 'red';
    if (name.includes('orange') || styleUrl.includes('orange')) return 'orange';
    if (name.includes('yellow') || styleUrl.includes('yellow')) return 'yellow';
    return null;
}

function parseChemicalFromDescription(descHtml) {
    if (!descHtml || typeof descHtml !== 'string') return null;
    const normalized = descHtml
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|li|tr)>/gi, '\n');
    const doc = new DOMParser().parseFromString(normalized, 'text/html');
    const plainText = (doc.body ? doc.body.textContent : normalized) || '';
    const match = plainText.match(/Chemical(?:\s+Name)?\s*:\s*([^\r\n]+)/i);
    if (match && match[1]) {
        const cleaned = match[1].replace(/\u00a0/g, ' ').trim();
        if (cleaned) return cleaned;
    }
    return null;
}

function extractChemicalName(kmlDom, geojson) {
    if (kmlDom) {
        const descNodes = kmlDom.querySelectorAll('description');
        for (const node of descNodes) {
            const chem = parseChemicalFromDescription(node.textContent || '');
            if (chem) return chem;
        }
    }
    if (geojson && Array.isArray(geojson.features)) {
        for (const feature of geojson.features) {
            const desc = feature.properties && feature.properties.description;
            const chem = parseChemicalFromDescription(desc);
            if (chem) return chem;
        }
    }
    return null;
}

function resetChemicalDisplay() {
    if (chemicalCard) chemicalCard.classList.add('hidden');
    if (chemicalNameEl) {
        chemicalNameEl.textContent = '--';
        chemicalNameEl.classList.remove('muted');
    }
}

function updateChemicalDisplay(chemicalName) {
    if (!chemicalCard || !chemicalNameEl) return;
    chemicalCard.classList.remove('hidden');
    if (chemicalName) {
        chemicalNameEl.textContent = chemicalName;
        chemicalNameEl.classList.remove('muted');
    } else {
        chemicalNameEl.textContent = 'Not specified in KML';
        chemicalNameEl.classList.add('muted');
    }
}

function extractSourcePoint(geojson) {
    if (!geojson || !Array.isArray(geojson.features)) return null;
    for (const feature of geojson.features) {
        if (!feature.geometry || feature.geometry.type !== 'Point') continue;
        const name = feature.properties && feature.properties.name
            ? String(feature.properties.name).toLowerCase()
            : '';
        if (name.includes('source')) {
            const coords = feature.geometry.coordinates;
            if (Array.isArray(coords) && coords.length >= 2) {
                return turf.point([coords[0], coords[1]]);
            }
        }
    }
    return null;
}

function formatDistance(meters) {
    if (meters === null || meters === undefined || !Number.isFinite(meters)) return 'N/A';
    if (meters >= 1000) return `${(meters / 1000).toFixed(2)} km`;
    return `${Math.round(meters).toLocaleString()} m`;
}

function formatArea(areaM2) {
    if (areaM2 === null || areaM2 === undefined || !Number.isFinite(areaM2)) return '--';
    if (areaM2 >= 100000) return `${(areaM2 / 1000000).toFixed(2)} km²`;
    return `${Math.round(areaM2).toLocaleString()} m²`;
}

function repairPolygonFeature(feature) {
    if (!feature || !feature.geometry) return null;
    const gType = feature.geometry.type;
    if (gType !== 'Polygon' && gType !== 'MultiPolygon') return null;

    const baseProps = feature.properties ? Object.assign({}, feature.properties) : {};
    let cleaned;
    try {
        cleaned = turf.cleanCoords({
            type: 'Feature',
            properties: baseProps,
            geometry: feature.geometry
        });
    } catch (e) {
        cleaned = {
            type: 'Feature',
            properties: baseProps,
            geometry: feature.geometry
        };
    }

    try {
        const flattened = turf.flatten(cleaned);
        const simpleParts = [];
        for (const poly of flattened.features) {
            if (!poly.geometry || !poly.geometry.coordinates || poly.geometry.coordinates.length === 0) continue;
            const outerRing = poly.geometry.coordinates[0];
            if (!outerRing || outerRing.length < 4) continue;
            try {
                const kinks = turf.kinks(poly);
                if (kinks && kinks.features && kinks.features.length > 0) {
                    const unkinked = turf.unkinkPolygon(poly);
                    for (const part of unkinked.features) {
                        if (turf.area(part) > 0.1) simpleParts.push(part);
                    }
                    continue;
                }
            } catch (e) { }
            if (turf.area(poly) > 0.1) simpleParts.push(poly);
        }
        if (simpleParts.length === 0) return null;
        let merged = simpleParts[0];
        for (let i = 1; i < simpleParts.length; i++) {
            try {
                const u = turf.union(merged, simpleParts[i]);
                if (u) merged = u;
            } catch (e) { }
        }
        merged.properties = baseProps;
        return merged;
    } catch (e) {
        return cleaned;
    }
}

function cleanZoneFeature(feature) {
    return repairPolygonFeature(feature) || {
        type: 'Feature',
        properties: {},
        geometry: feature.geometry
    };
}

function unionFeatures(featureList) {
    if (!featureList || featureList.length === 0) return null;
    let merged = cleanZoneFeature(featureList[0]);
    for (let i = 1; i < featureList.length; i++) {
        try {
            const next = turf.union(merged, cleanZoneFeature(featureList[i]));
            if (next) merged = next;
        } catch (e) {
            console.warn('Union failed for zone polygon:', e);
        }
    }
    return merged;
}

function safeDifferenceArea(outerFeature, innerFeature, outerTotalArea, innerTotalArea) {
    if (!outerFeature) return null;
    if (!innerFeature) return outerTotalArea;
    try {
        const diff = turf.difference(outerFeature, innerFeature);
        if (!diff) {
            try {
                if (turf.booleanWithin(outerFeature, innerFeature)) return 0;
            } catch (e) { }
            return Math.max(0, outerTotalArea - innerTotalArea);
        }
        return turf.area(diff);
    } catch (e) {
        console.warn('Difference failed, using area fallback:', e);
        return Math.max(0, outerTotalArea - innerTotalArea);
    }
}

function computeMaxDistanceFromSource(zoneFeature, sourcePoint) {
    if (!zoneFeature || !sourcePoint) return null;
    let maxDist = null;
    turf.coordEach(zoneFeature, function (coord) {
        if (!Array.isArray(coord) || coord.length < 2) return;
        const d = turf.distance(sourcePoint, turf.point([coord[0], coord[1]]), { units: 'meters' });
        if (maxDist === null || d > maxDist) {
            maxDist = d;
        }
    });
    return maxDist;
}

function computeZoneMetrics(geojson, sourcePoint) {
    const grouped = { red: [], orange: [], yellow: [] };
    geojson.features.forEach(feature => {
        const key = getZoneColorKey(feature);
        if (key) grouped[key].push(feature);
    });

    const unions = {
        red: unionFeatures(grouped.red),
        orange: unionFeatures(grouped.orange),
        yellow: unionFeatures(grouped.yellow)
    };

    const totalAreas = {
        red: unions.red ? turf.area(unions.red) : null,
        orange: unions.orange ? turf.area(unions.orange) : null,
        yellow: unions.yellow ? turf.area(unions.yellow) : null
    };

    const innerForYellow = unionFeatures([unions.red, unions.orange].filter(Boolean));
    const innerForYellowArea = innerForYellow ? turf.area(innerForYellow) : 0;
    const cumYellow = unionFeatures([unions.red, unions.orange, unions.yellow].filter(Boolean));

    currentCumulativeZones = {
        red: unions.red,
        orange: innerForYellow,
        yellow: cumYellow
    };

    const exclAreas = {
        red: totalAreas.red,
        orange: safeDifferenceArea(unions.orange, unions.red, totalAreas.orange, totalAreas.red || 0),
        yellow: safeDifferenceArea(unions.yellow, innerForYellow, totalAreas.yellow, innerForYellowArea)
    };

    const metrics = {};
    for (const key of ['red', 'orange', 'yellow']) {
        const zoneUnion = unions[key];
        if (!zoneUnion) {
            metrics[key] = {
                hasZone: false,
                maxDistText: '--',
                totalAreaText: '--',
                exclusiveAreaText: '--'
            };
            continue;
        }
        const maxDistM = computeMaxDistanceFromSource(zoneUnion, sourcePoint);
        metrics[key] = {
            hasZone: true,
            maxDistText: formatDistance(maxDistM),
            totalAreaText: formatArea(totalAreas[key]),
            exclusiveAreaText: formatArea(exclAreas[key])
        };
    }
    return metrics;
}

function bindThreatZoneTooltips(countsByZone) {
    if (!threatZonesLayer || !currentZoneMetrics) return;
    threatZonesLayer.eachLayer(function (layer) {
        const key = getZoneColorKey(layer.feature);
        if (!key || !currentZoneMetrics[key]) return;
        const m = currentZoneMetrics[key];
        const label = key.charAt(0).toUpperCase() + key.slice(1);
        const countPart = countsByZone ? `Buildings: ${countsByZone[key]} | ` : '';
        layer.unbindTooltip();
        layer.bindTooltip(
            `${label} Zone | ${countPart}Max Dist: ${m.maxDistText} | Total Area: ${m.totalAreaText} | Exclusive Area: ${m.exclusiveAreaText}`
        );
    });
}

function processKML(kmlText) {
    try {
        const parser = new DOMParser();
        const kmlDom = parser.parseFromString(kmlText, 'text/xml');
        const parseError = kmlDom.querySelector('parsererror');
        if (parseError) {
            throw new Error('Invalid XML/KML file.');
        }

        const geojson = toGeoJSON.kml(kmlDom);

        if (!geojson.features || geojson.features.length === 0) {
            throw new Error('No valid features found in KML.');
        }

        threatZonesGeoJSON = geojson;
        lastFetchedBuildingsGeoJSON = null;
        currentCumulativeZones = null;

        // Clear existing layers
        if (threatZonesLayer) map.removeLayer(threatZonesLayer);
        if (buildingsLayer) map.removeLayer(buildingsLayer);
        if (sourcePointLayer) {
            map.removeLayer(sourcePointLayer);
            sourcePointLayer = null;
        }

        updateCounts(0, 0, 0);
        resetZoneMetrics();

        const chemicalName = extractChemicalName(kmlDom, geojson);
        updateChemicalDisplay(chemicalName);

        const sourcePoint = extractSourcePoint(geojson);
        currentZoneMetrics = computeZoneMetrics(geojson, sourcePoint);
        updateZoneMetrics(currentZoneMetrics);

        // Add to map
        threatZonesLayer = L.geoJSON(geojson, {
            filter: function (feature) {
                return feature.geometry && (feature.geometry.type === 'Polygon' || feature.geometry.type === 'MultiPolygon');
            },
            style: function (feature) {
                const isConfidence = isConfidenceLineFeature(feature);
                const name = feature.properties && feature.properties.name ? feature.properties.name.toLowerCase() : '';
                const styleUrl = (feature.properties && feature.properties.styleUrl ? feature.properties.styleUrl : '').toLowerCase();

                let color = '#3388ff';
                if (name.includes('red') || styleUrl.includes('red')) color = '#ef4444';
                else if (name.includes('orange') || styleUrl.includes('orange')) color = '#f97316';
                else if (name.includes('yellow') || styleUrl.includes('yellow')) color = '#eab308';

                return {
                    color: color,
                    fillColor: color,
                    fillOpacity: isConfidence ? 0 : 0.3,
                    dashArray: isConfidence ? '6, 6' : null,
                    weight: isConfidence ? 1.5 : 2
                };
            }
        }).addTo(map);

        bindThreatZoneTooltips(null);

        if (sourcePoint) {
            const [srcLon, srcLat] = sourcePoint.geometry.coordinates;
            const sourceTooltip = chemicalName
                ? `ALOHA Source Point (${chemicalName})`
                : 'ALOHA Source Point';
            sourcePointLayer = L.circleMarker([srcLat, srcLon], {
                radius: 6,
                color: '#ffffff',
                weight: 2,
                fillColor: '#ef4444',
                fillOpacity: 1
            }).bindTooltip(sourceTooltip).addTo(map);
        }

        const threatZonePolygons = {
            type: 'FeatureCollection',
            features: geojson.features.filter(f => getZoneColorKey(f) !== null)
        };
        const targetLayerForBounds = threatZonePolygons.features.length > 0
            ? L.geoJSON(threatZonePolygons)
            : threatZonesLayer;

        const bounds = targetLayerForBounds.getBounds();
        if (!bounds.isValid()) {
            throw new Error('No valid polygon threat zones found in KML.');
        }
        map.fitBounds(bounds);

        const queryArea = threatZonePolygons.features.length > 0
            ? threatZonePolygons
            : geojson;
        fetchBuildings(bounds, queryArea);

    } catch (error) {
        console.error(error);
        resetChemicalDisplay();
        statusMessage.style.color = 'var(--error-text)';
        statusMessage.textContent = 'Error parsing KML: ' + error.message;
        showLoading(false);
    }
}

function buildOverpassPolyFilter(queryAreaOrFeature) {
    try {
        let target = null;
        if (queryAreaOrFeature && queryAreaOrFeature.type === 'FeatureCollection') {
            target = unionFeatures(queryAreaOrFeature.features || []);
        } else if (queryAreaOrFeature && queryAreaOrFeature.type === 'Feature') {
            target = queryAreaOrFeature;
        }
        if (!target) {
            target = turf.convex(queryAreaOrFeature);
        }
        if (!target) return null;

        try {
            const buffered = turf.buffer(target, 0.05, { units: 'kilometers' });
            if (buffered) target = buffered;
        } catch (e) { }

        let simplified = target;
        try {
            simplified = turf.simplify(target, { tolerance: 0.00035, highQuality: true, mutate: false });
        } catch (e) { }

        let ring = null;
        if (simplified.geometry && simplified.geometry.type === 'Polygon') {
            ring = simplified.geometry.coordinates[0];
        } else {
            const hull = turf.convex(simplified);
            if (hull && hull.geometry && hull.geometry.type === 'Polygon') {
                ring = hull.geometry.coordinates[0];
            }
        }
        if (ring && ring.length >= 4) {
            const coordsStr = ring
                .map(pt => `${pt[1].toFixed(6)} ${pt[0].toFixed(6)}`)
                .join(' ');
            return `(poly:"${coordsStr}")`;
        }
    } catch (e) {
        console.warn('Could not build poly filter, falling back to bbox:', e);
    }
    return null;
}

function stitchWayRing(segments) {
    if (!segments || segments.length === 0) return [];
    const rings = [];
    const unused = segments.map(seg => seg.slice());

    while (unused.length > 0) {
        let current = unused.shift();
        let changed = true;
        while (changed && unused.length > 0) {
            changed = false;
            const first = current[0];
            const last = current[current.length - 1];
            if (first[0] === last[0] && first[1] === last[1]) break;

            for (let i = 0; i < unused.length; i++) {
                const seg = unused[i];
                const sFirst = seg[0];
                const sLast = seg[seg.length - 1];
                if (last[0] === sFirst[0] && last[1] === sFirst[1]) {
                    current = current.concat(seg.slice(1));
                    unused.splice(i, 1);
                    changed = true;
                    break;
                } else if (last[0] === sLast[0] && last[1] === sLast[1]) {
                    current = current.concat(seg.slice(0, -1).reverse());
                    unused.splice(i, 1);
                    changed = true;
                    break;
                }
            }
        }
        if (current.length >= 4) {
            const f = current[0];
            const l = current[current.length - 1];
            if (f[0] !== l[0] || f[1] !== l[1]) {
                current.push([f[0], f[1]]);
            }
            rings.push(current);
        }
    }
    return rings;
}

function assignInnerRingsToOuters(outerRings, innerRings) {
    if (!innerRings || innerRings.length === 0) {
        return outerRings.map(r => [r]);
    }
    const outers = outerRings.map(r => ({
        outer: r,
        holes: [],
        poly: null,
        bbox: null
    }));
    for (const o of outers) {
        try {
            o.poly = turf.polygon([o.outer]);
            o.bbox = turf.bbox(o.poly);
        } catch (e) { }
    }
    for (const hole of innerRings) {
        let assigned = false;
        try {
            const holePoly = turf.polygon([hole]);
            const holePt = turf.pointOnFeature(holePoly);
            const ptCoord = holePt.geometry.coordinates;
            for (const o of outers) {
                if (!o.poly || !o.bbox) continue;
                if (ptCoord[0] < o.bbox[0] || ptCoord[0] > o.bbox[2] || ptCoord[1] < o.bbox[1] || ptCoord[1] > o.bbox[3]) {
                    continue;
                }
                if (turf.booleanPointInPolygon(holePt, o.poly)) {
                    o.holes.push(hole);
                    assigned = true;
                    break;
                }
            }
        } catch (e) { }
        if (!assigned && outers.length > 0) {
            outers[0].holes.push(hole);
        }
    }
    return outers.map(o => [o.outer, ...o.holes]);
}

function overpassToGeoJSON(osmData) {
    if (!osmData || !Array.isArray(osmData.elements)) {
        return { type: 'FeatureCollection', features: [] };
    }
    if (osmData.elements.some(el => el.type === 'way' && !Array.isArray(el.geometry))) {
        return osmtogeojson(osmData);
    }

    const relationMemberWayIds = new Set();
    for (const el of osmData.elements) {
        if (el.type === 'relation' && Array.isArray(el.members)) {
            for (const m of el.members) {
                if (m.type === 'way' && m.id != null) {
                    relationMemberWayIds.add(m.id);
                }
            }
        }
    }

    const features = [];
    for (const el of osmData.elements) {
        const tags = el.tags || {};
        if (tags.building === 'no') continue;

        if (el.type === 'way' && Array.isArray(el.geometry) && el.geometry.length >= 3) {
            if (relationMemberWayIds.has(el.id)) continue;
            const ring = el.geometry.map(pt => [pt.lon, pt.lat]);
            const first = ring[0];
            const last = ring[ring.length - 1];
            if (first[0] !== last[0] || first[1] !== last[1]) {
                ring.push([first[0], first[1]]);
            }
            if (ring.length >= 4) {
                features.push({
                    type: 'Feature',
                    id: `way/${el.id}`,
                    properties: Object.assign({ osmId: `way/${el.id}` }, tags),
                    geometry: { type: 'Polygon', coordinates: [ring] }
                });
            }
        } else if (el.type === 'relation' && Array.isArray(el.members)) {
            const outerSegs = [];
            const innerSegs = [];
            for (const m of el.members) {
                if (m.type === 'way' && Array.isArray(m.geometry) && m.geometry.length >= 2) {
                    const coords = m.geometry.map(pt => [pt.lon, pt.lat]);
                    if (m.role === 'inner') innerSegs.push(coords);
                    else outerSegs.push(coords);
                }
            }
            const outerRings = stitchWayRing(outerSegs);
            const innerRings = stitchWayRing(innerSegs);
            if (outerRings.length === 1) {
                features.push({
                    type: 'Feature',
                    id: `relation/${el.id}`,
                    properties: Object.assign({ osmId: `relation/${el.id}` }, tags),
                    geometry: { type: 'Polygon', coordinates: [outerRings[0], ...innerRings] }
                });
            } else if (outerRings.length > 1) {
                const polyCoordsList = assignInnerRingsToOuters(outerRings, innerRings);
                features.push({
                    type: 'Feature',
                    id: `relation/${el.id}`,
                    properties: Object.assign({ osmId: `relation/${el.id}` }, tags),
                    geometry: { type: 'MultiPolygon', coordinates: polyCoordsList }
                });
            }
        } else if (el.type === 'node' && tags.building && Number.isFinite(el.lon) && Number.isFinite(el.lat)) {
            features.push({
                type: 'Feature',
                id: `node/${el.id}`,
                properties: Object.assign({ osmId: `node/${el.id}` }, tags),
                geometry: { type: 'Point', coordinates: [el.lon, el.lat] }
            });
        }
    }
    return { type: 'FeatureCollection', features };
}

let lastDataSourceLabel = 'OpenStreetMap';

function tileBoundsLonLat(z, tx, ty) {
    const n1 = Math.PI - (2 * Math.PI * ty) / Math.pow(2, z);
    const n2 = Math.PI - (2 * Math.PI * (ty + 1)) / Math.pow(2, z);
    const west = (tx / Math.pow(2, z)) * 360 - 180;
    const east = ((tx + 1) / Math.pow(2, z)) * 360 - 180;
    const north = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n1) - Math.exp(-n1)));
    const south = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n2) - Math.exp(-n2)));
    return [west, south, east, north];
}

function decodeMvtBuildings(buffer, z, tx, ty) {
    const bytes = new Uint8Array(buffer);
    const [tileWest, tileSouth, tileEast, tileNorth] = tileBoundsLonLat(z, tx, ty);
    const epsLon = (tileEast - tileWest) * 0.005;
    const epsLat = (tileNorth - tileSouth) * 0.005;

    function readVarint(posObj) {
        let result = 0;
        let shift = 0;
        while (posObj.pos < bytes.length) {
            const b = bytes[posObj.pos++];
            result |= (b & 0x7f) << shift;
            if ((b & 0x80) === 0) return result >>> 0;
            shift += 7;
        }
        return result >>> 0;
    }

    function readVarint64Skip(posObj) {
        while (posObj.pos < bytes.length) {
            if ((bytes[posObj.pos++] & 0x80) === 0) return;
        }
    }

    function skipField(wireType, posObj) {
        if (wireType === 0) readVarint64Skip(posObj);
        else if (wireType === 1) posObj.pos += 8;
        else if (wireType === 2) {
            const len = readVarint(posObj);
            posObj.pos += len;
        } else if (wireType === 5) posObj.pos += 4;
        else throw new Error('Unsupported protobuf wire type: ' + wireType);
    }

    function readPackedVarints(end) {
        const arr = [];
        const p = { pos: posObjGlobal.pos };
        while (p.pos < end) {
            arr.push(readVarint(p));
        }
        posObjGlobal.pos = p.pos;
        return arr;
    }

    function zigzag(n) {
        return (n >>> 1) ^ -(n & 1);
    }

    function tilePointToLngLat(px, py, extent) {
        const n = Math.PI - (2 * Math.PI * (ty + py / extent)) / Math.pow(2, z);
        const lon = ((tx + px / extent) / Math.pow(2, z)) * 360 - 180;
        const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
        return [lon, lat];
    }

    function ringSignedArea(ring) {
        let area = 0;
        for (let i = 0, len = ring.length; i < len - 1; i++) {
            area += (ring[i][0] * ring[i + 1][1]) - (ring[i + 1][0] * ring[i][1]);
        }
        return area / 2;
    }

    function decodeFeatureGeometry(geomInts, extent) {
        const rings = [];
        let cx = 0;
        let cy = 0;
        let currentRing = null;
        let i = 0;

        while (i < geomInts.length) {
            const cmdInt = geomInts[i++];
            const cmd = cmdInt & 0x7;
            const count = cmdInt >>> 3;

            if (cmd === 1) {
                for (let c = 0; c < count; c++) {
                    cx += zigzag(geomInts[i++]);
                    cy += zigzag(geomInts[i++]);
                    if (c === 0) {
                        currentRing = [[cx, cy]];
                    } else if (currentRing) {
                        currentRing.push([cx, cy]);
                    }
                }
            } else if (cmd === 2) {
                for (let c = 0; c < count; c++) {
                    cx += zigzag(geomInts[i++]);
                    cy += zigzag(geomInts[i++]);
                    if (currentRing) currentRing.push([cx, cy]);
                }
            } else if (cmd === 7) {
                if (currentRing && currentRing.length >= 3) {
                    const f = currentRing[0];
                    const l = currentRing[currentRing.length - 1];
                    if (f[0] !== l[0] || f[1] !== l[1]) {
                        currentRing.push([f[0], f[1]]);
                    }
                    if (currentRing.length >= 4) {
                        rings.push(currentRing);
                    }
                }
                currentRing = null;
            } else {
                break;
            }
        }

        if (rings.length === 0) return null;

        const polygons = [];
        let currentPoly = null;
        for (const ring of rings) {
            const area = ringSignedArea(ring);
            const lngLatRing = ring.map(pt => tilePointToLngLat(pt[0], pt[1], extent));
            if (area > 0) {
                currentPoly = [lngLatRing];
                polygons.push(currentPoly);
            } else if (area < 0 && currentPoly) {
                currentPoly.push(lngLatRing);
            }
        }

        return polygons;
    }

    const posObjGlobal = { pos: 0 };
    const decoder = new TextDecoder('utf-8');
    const features = [];

    function parseLayer(layerEnd) {
        let layerName = '';
        let extent = 4096;
        const rawFeatures = [];

        while (posObjGlobal.pos < layerEnd) {
            const tag = readVarint(posObjGlobal);
            const fieldNum = tag >>> 3;
            const wireType = tag & 0x7;

            if (fieldNum === 1 && wireType === 2) {
                const len = readVarint(posObjGlobal);
                layerName = decoder.decode(bytes.subarray(posObjGlobal.pos, posObjGlobal.pos + len));
                posObjGlobal.pos += len;
            } else if (fieldNum === 2 && wireType === 2) {
                const len = readVarint(posObjGlobal);
                const featEnd = posObjGlobal.pos + len;
                let featType = 0;
                let geomInts = null;

                while (posObjGlobal.pos < featEnd) {
                    const fTag = readVarint(posObjGlobal);
                    const fNum = fTag >>> 3;
                    const fWire = fTag & 0x7;

                    if (fNum === 3 && fWire === 0) {
                        featType = readVarint(posObjGlobal);
                    } else if (fNum === 4 && fWire === 2) {
                        const gLen = readVarint(posObjGlobal);
                        geomInts = readPackedVarints(posObjGlobal.pos + gLen);
                    } else {
                        skipField(fWire, posObjGlobal);
                    }
                }

                if (featType === 3 && geomInts) {
                    rawFeatures.push(geomInts);
                }
            } else if (fieldNum === 5 && wireType === 0) {
                extent = readVarint(posObjGlobal) || 4096;
            } else {
                skipField(wireType, posObjGlobal);
            }
        }

        if (layerName === 'building') {
            for (const geomInts of rawFeatures) {
                const polygons = decodeFeatureGeometry(geomInts, extent);
                if (polygons && polygons.length > 0) {
                    for (const polyCoords of polygons) {
                        const outer = polyCoords[0];
                        let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;
                        for (const pt of outer) {
                            if (pt[0] < minLon) minLon = pt[0];
                            if (pt[1] < minLat) minLat = pt[1];
                            if (pt[0] > maxLon) maxLon = pt[0];
                            if (pt[1] > maxLat) maxLat = pt[1];
                        }
                        const touchesEdge = (
                            minLon <= tileWest + epsLon ||
                            maxLon >= tileEast - epsLon ||
                            minLat <= tileSouth + epsLat ||
                            maxLat >= tileNorth - epsLat
                        );
                        features.push({
                            type: 'Feature',
                            properties: { source: 'openfreemap', _tileEdge: touchesEdge },
                            geometry: { type: 'Polygon', coordinates: polyCoords }
                        });
                    }
                }
            }
        }
    }

    while (posObjGlobal.pos < bytes.length) {
        const tag = readVarint(posObjGlobal);
        const fieldNum = tag >>> 3;
        const wireType = tag & 0x7;
        if (fieldNum === 3 && wireType === 2) {
            const len = readVarint(posObjGlobal);
            parseLayer(posObjGlobal.pos + len);
        } else {
            skipField(wireType, posObjGlobal);
        }
    }

    return features;
}

function stitchMvtBoundaryFeatures(rawFeatures, targetBbox) {
    const interior = [];
    const edgeItems = [];
    const pad = 0.00002;

    for (const f of rawFeatures) {
        try {
            const bbox = turf.bbox(f);
            if (!bboxOverlaps(bbox, targetBbox)) continue;
            if (f.properties && f.properties._tileEdge) {
                edgeItems.push({
                    feature: f,
                    bbox: [bbox[0] - pad, bbox[1] - pad, bbox[2] + pad, bbox[3] + pad],
                    visited: false
                });
            } else {
                interior.push(f);
            }
        } catch (e) { }
    }

    if (edgeItems.length === 0) return interior;

    const cellSize = 0.001;
    const grid = new Map();
    const addToGrid = (idx, bbox) => {
        const x0 = Math.floor(bbox[0] / cellSize);
        const x1 = Math.floor(bbox[2] / cellSize);
        const y0 = Math.floor(bbox[1] / cellSize);
        const y1 = Math.floor(bbox[3] / cellSize);
        for (let gx = x0; gx <= x1; gx++) {
            for (let gy = y0; gy <= y1; gy++) {
                const key = `${gx},${gy}`;
                if (!grid.has(key)) grid.set(key, []);
                grid.get(key).push(idx);
            }
        }
    };
    edgeItems.forEach((item, idx) => addToGrid(idx, item.bbox));

    const stitched = [];
    for (let i = 0; i < edgeItems.length; i++) {
        if (edgeItems[i].visited) continue;
        edgeItems[i].visited = true;
        const cluster = [edgeItems[i].feature];
        const queue = [i];

        while (queue.length > 0) {
            const curIdx = queue.shift();
            const cur = edgeItems[curIdx];
            const x0 = Math.floor(cur.bbox[0] / cellSize);
            const x1 = Math.floor(cur.bbox[2] / cellSize);
            const y0 = Math.floor(cur.bbox[1] / cellSize);
            const y1 = Math.floor(cur.bbox[3] / cellSize);

            for (let gx = x0; gx <= x1; gx++) {
                for (let gy = y0; gy <= y1; gy++) {
                    const bucket = grid.get(`${gx},${gy}`);
                    if (!bucket) continue;
                    for (const candIdx of bucket) {
                        if (edgeItems[candIdx].visited) continue;
                        const cand = edgeItems[candIdx];
                        if (!bboxOverlaps(cur.bbox, cand.bbox)) continue;
                        try {
                            if (turf.booleanIntersects(cur.feature, cand.feature)) {
                                cand.visited = true;
                                cluster.push(cand.feature);
                                queue.push(candIdx);
                            }
                        } catch (e) { }
                    }
                }
            }
        }

        if (cluster.length === 1) {
            stitched.push(cluster[0]);
        } else {
            const merged = unionFeatures(cluster);
            if (merged) {
                merged.properties = { source: 'openfreemap' };
                stitched.push(merged);
            }
        }
    }

    return interior.concat(stitched);
}

function lonLatToTile(lon, lat, z) {
    const x = Math.floor(((lon + 180) / 360) * Math.pow(2, z));
    const latRad = (lat * Math.PI) / 180;
    const y = Math.floor(
        ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * Math.pow(2, z)
    );
    return [x, y];
}

async function fetchBuildingsFromOpenFreeMap(bounds, plumeZone) {
    showLoading(true, 'Fetching buildings (OpenFreeMap CDN)...');
    const tileJsonResp = await fetch('https://tiles.openfreemap.org/planet');
    if (!tileJsonResp.ok) {
        throw new Error(`OpenFreeMap metadata failed (HTTP ${tileJsonResp.status})`);
    }
    const tileJson = await tileJsonResp.json();
    const template = tileJson && Array.isArray(tileJson.tiles) && tileJson.tiles[0];
    if (!template) {
        throw new Error('OpenFreeMap tile template missing');
    }

    const south = bounds.getSouth();
    const west = bounds.getWest();
    const north = bounds.getNorth();
    const east = bounds.getEast();

    const buildFilteredTiles = (tz) => {
        const [xMin, yMin] = lonLatToTile(west, north, tz);
        const [xMax, yMax] = lonLatToTile(east, south, tz);
        const list = [];
        for (let x = xMin; x <= xMax; x++) {
            for (let y = yMin; y <= yMax; y++) {
                if (plumeZone) {
                    try {
                        const tb = tileBoundsLonLat(tz, x, y);
                        if (!turf.booleanIntersects(turf.bboxPolygon(tb), plumeZone)) continue;
                    } catch (e) { }
                }
                list.push({ z: tz, x, y });
            }
        }
        return list;
    };

    let z = Math.min(tileJson.maxzoom || 14, 14);
    let tileCoords = buildFilteredTiles(z);

    if (tileCoords.length > 64) {
        const zFallback = Math.max(tileJson.minzoom || 13, 13);
        if (zFallback < z) {
            z = zFallback;
            tileCoords = buildFilteredTiles(z);
        }
    }

    if (tileCoords.length > 120) {
        throw new Error('Selected KML area is too large for browser building download.');
    }

    const tileFeaturesList = [];
    const batchSize = 6;
    for (let i = 0; i < tileCoords.length; i += batchSize) {
        const batch = tileCoords.slice(i, i + batchSize);
        showLoading(true, `Fetching buildings (CDN tiles ${Math.min(i + batchSize, tileCoords.length)}/${tileCoords.length})...`);
        const results = await Promise.all(
            batch.map(async ({ z: tz, x, y }) => {
                const url = template.replace('{z}', tz).replace('{x}', x).replace('{y}', y);
                const resp = await fetch(url);
                if (!resp.ok) {
                    if (resp.status === 404 || resp.status === 204) return [];
                    throw new Error(`Tile fetch failed (${resp.status})`);
                }
                const buf = await resp.arrayBuffer();
                return decodeMvtBuildings(buf, tz, x, y);
            })
        );
        for (const r of results) {
            for (const f of r) tileFeaturesList.push(f);
        }
    }

    const targetBbox = [west, south, east, north];
    const stitchedFeatures = stitchMvtBoundaryFeatures(tileFeaturesList, targetBbox);
    return { type: 'FeatureCollection', features: stitchedFeatures };
}

const OVERPASS_ENDPOINTS = [
    'https://overpass-api.de/api/interpreter',
    'https://overpass.kumi.systems/api/interpreter',
    'https://maps.mail.ru/osm/tools/overpass/api/interpreter',
    'https://overpass.private.coffee/api/interpreter'
];

async function queryOverpassArea(areaFilter, timeoutSec = 20) {
    const query = `[out:json][timeout:${timeoutSec}];(way["building"]${areaFilter};relation["building"]${areaFilter};node["building"]${areaFilter};);out geom qt;`;
    let lastError = null;

    for (let offset = 0; offset < OVERPASS_ENDPOINTS.length; offset++) {
        const idx = (preferredOverpassEndpointIdx + offset) % OVERPASS_ENDPOINTS.length;
        const endpoint = OVERPASS_ENDPOINTS[idx];
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeoutSec * 1000);
        try {
            console.log('Trying Overpass endpoint:', endpoint);
            const url = endpoint + '?data=' + encodeURIComponent(query);
            const response = await fetch(url, { signal: controller.signal });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            if (!data || !Array.isArray(data.elements)) {
                throw new Error('Invalid Overpass JSON response');
            }
            if (data.remark && data.elements.length === 0) {
                throw new Error(data.remark);
            }
            preferredOverpassEndpointIdx = idx;
            return data;
        } catch (e) {
            lastError = e;
            console.warn(endpoint + ' failed:', e.message || e);
        } finally {
            clearTimeout(timeoutId);
        }
    }
    throw lastError || new Error('All Overpass endpoints failed');
}

async function fetchBuildings(bounds, queryArea) {
    showLoading(true, 'Fetching OSM buildings...');
    statusMessage.style.color = '';
    statusMessage.textContent = '';

    const south = bounds.getSouth();
    const west = bounds.getWest();
    const north = bounds.getNorth();
    const east = bounds.getEast();
    const mergedPlume = (currentCumulativeZones && currentCumulativeZones.yellow)
        ? currentCumulativeZones.yellow
        : unionFeatures((queryArea && queryArea.features) || []);

    try {
        const widthKm = turf.distance(turf.point([west, south]), turf.point([east, south]), { units: 'kilometers' });
        const heightKm = turf.distance(turf.point([west, south]), turf.point([west, north]), { units: 'kilometers' });
        const plumeAreaKm2 = mergedPlume ? turf.area(mergedPlume) / 1e6 : (widthKm * heightKm);

        const cells = [];
        if (plumeAreaKm2 <= 8 && widthKm <= 4 && heightKm <= 4) {
            const bboxFilter = `(${south.toFixed(6)},${west.toFixed(6)},${north.toFixed(6)},${east.toFixed(6)})`;
            const areaFilter = buildOverpassPolyFilter(mergedPlume || queryArea) || bboxFilter;
            cells.push({
                bounds,
                plume: mergedPlume,
                areaFilter
            });
        } else {
            const cols = Math.min(4, Math.max(1, Math.ceil(widthKm / 3.5)));
            const rows = Math.min(4, Math.max(1, Math.ceil(heightKm / 3.5)));
            const lonStep = (east - west) / cols;
            const latStep = (north - south) / rows;
            let bufferedPlume = mergedPlume;
            if (mergedPlume) {
                try {
                    bufferedPlume = turf.buffer(mergedPlume, 0.05, { units: 'kilometers' }) || mergedPlume;
                } catch (e) { }
            }

            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const cWest = west + c * lonStep;
                    const cEast = c === cols - 1 ? east : west + (c + 1) * lonStep;
                    const cSouth = south + r * latStep;
                    const cNorth = r === rows - 1 ? north : south + (r + 1) * latStep;
                    const cellPoly = turf.bboxPolygon([cWest, cSouth, cEast, cNorth]);

                    let clippedPlume = bufferedPlume;
                    if (bufferedPlume) {
                        try {
                            if (!turf.booleanIntersects(cellPoly, bufferedPlume)) continue;
                            const inter = turf.intersect(cellPoly, bufferedPlume);
                            if (!inter) continue;
                            clippedPlume = inter;
                        } catch (e) { }
                    }

                    const cellBboxFilter = `(${cSouth.toFixed(6)},${cWest.toFixed(6)},${cNorth.toFixed(6)},${cEast.toFixed(6)})`;
                    const cellFilter = (clippedPlume ? buildOverpassPolyFilter(clippedPlume) : null) || cellBboxFilter;
                    cells.push({
                        bounds: L.latLngBounds([cSouth, cWest], [cNorth, cEast]),
                        plume: clippedPlume,
                        areaFilter: cellFilter
                    });
                }
            }
        }

        const seenElementKeys = new Set();
        const mergedElements = [];
        const failedCells = [];

        for (let i = 0; i < cells.length; i++) {
            if (cells.length > 1) {
                showLoading(true, `Fetching OSM buildings (sector ${i + 1}/${cells.length})...`);
            }
            try {
                const osmData = await queryOverpassArea(cells[i].areaFilter, 20);
                for (const el of osmData.elements) {
                    const key = `${el.type}/${el.id}`;
                    if (!seenElementKeys.has(key)) {
                        seenElementKeys.add(key);
                        mergedElements.push(el);
                    }
                }
            } catch (cellErr) {
                console.warn(`Overpass sector ${i + 1} failed:`, cellErr);
                failedCells.push(cells[i]);
            }
        }

        let combinedFeatures = [];
        let usedOverpass = mergedElements.length > 0 || failedCells.length === 0;
        let usedFallback = false;

        if (mergedElements.length > 0) {
            const osmGeoJSON = overpassToGeoJSON({ elements: mergedElements });
            combinedFeatures = combinedFeatures.concat(osmGeoJSON.features);
        }

        if (failedCells.length > 0) {
            usedFallback = true;
            if (failedCells.length === cells.length) {
                const fallbackData = await fetchBuildingsFromOpenFreeMap(bounds, mergedPlume);
                combinedFeatures = fallbackData.features;
                usedOverpass = false;
            } else {
                for (let i = 0; i < failedCells.length; i++) {
                    const fc = failedCells[i];
                    const fallbackData = await fetchBuildingsFromOpenFreeMap(fc.bounds, fc.plume || mergedPlume);
                    combinedFeatures = combinedFeatures.concat(fallbackData.features);
                }
            }
        }

        if (usedOverpass && usedFallback) {
            lastDataSourceLabel = 'OpenStreetMap + OpenFreeMap';
        } else if (usedOverpass) {
            lastDataSourceLabel = 'OpenStreetMap';
        } else {
            lastDataSourceLabel = 'OpenFreeMap (tile-stitched)';
        }

        lastFetchedBuildingsGeoJSON = { type: 'FeatureCollection', features: combinedFeatures };
        analyzeImpact(lastFetchedBuildingsGeoJSON);

    } catch (error) {
        console.error(error);
        statusMessage.style.color = 'var(--error-text)';
        statusMessage.textContent = 'Error fetching buildings: ' + error.message;
        showLoading(false);
    }
}

function bboxOverlaps(bboxA, bboxB) {
    return !(bboxA[2] < bboxB[0] || bboxA[0] > bboxB[2] || bboxA[3] < bboxB[1] || bboxA[1] > bboxB[3]);
}

function buildingMetadataScore(props) {
    if (!props) return 0;
    let score = 0;
    if (props.name) score += 3;
    if (props.building && props.building !== 'yes') score += 2;
    if (props.amenity) score += 2;
    if (props.osmId) score += 1;
    return score;
}

function deduplicateBuildingFeatures(features, outerZoneBbox) {
    const polyRecords = [];
    const pointFeatures = [];
    const cellSize = 0.001;
    const grid = new Map();

    const getCells = (bbox) => {
        const keys = [];
        const x0 = Math.floor(bbox[0] / cellSize);
        const x1 = Math.floor(bbox[2] / cellSize);
        const y0 = Math.floor(bbox[1] / cellSize);
        const y1 = Math.floor(bbox[3] / cellSize);
        for (let gx = x0; gx <= x1; gx++) {
            for (let gy = y0; gy <= y1; gy++) {
                keys.push(`${gx},${gy}`);
            }
        }
        return keys;
    };

    let outsideBboxCount = 0;

    for (const f of features) {
        if (!f || !f.geometry) continue;
        const gType = f.geometry.type;

        if (gType === 'Point') {
            const c = f.geometry.coordinates;
            if (!Array.isArray(c) || c.length < 2) continue;
            if (outerZoneBbox && (c[0] < outerZoneBbox[0] || c[0] > outerZoneBbox[2] || c[1] < outerZoneBbox[1] || c[1] > outerZoneBbox[3])) {
                outsideBboxCount++;
                continue;
            }
            pointFeatures.push(f);
            continue;
        }

        if (gType !== 'Polygon' && gType !== 'MultiPolygon') continue;

        let rawBbox;
        try {
            rawBbox = turf.bbox(f);
        } catch (e) {
            continue;
        }
        if (outerZoneBbox && !bboxOverlaps(rawBbox, outerZoneBbox)) {
            outsideBboxCount++;
            continue;
        }

        const repaired = repairPolygonFeature(f);
        if (!repaired) continue;

        let area = 0;
        let bbox;
        try {
            area = turf.area(repaired);
            bbox = turf.bbox(repaired);
        } catch (e) {
            continue;
        }
        if (area < 2) continue;

        const candidate = {
            feature: repaired,
            area,
            bbox,
            score: buildingMetadataScore(repaired.properties),
            dropped: false
        };

        const cells = getCells(bbox);
        const checked = new Set();
        let mergedOrDropped = false;

        for (const key of cells) {
            const bucket = grid.get(key);
            if (!bucket) continue;
            for (const idx of bucket) {
                if (checked.has(idx)) continue;
                checked.add(idx);
                const existing = polyRecords[idx];
                if (!existing || existing.dropped) continue;
                if (!bboxOverlaps(bbox, existing.bbox)) continue;

                try {
                    const inter = turf.intersect(repaired, existing.feature);
                    if (inter) {
                        const interArea = turf.area(inter);
                        const minArea = Math.min(area, existing.area);
                        if (minArea > 0 && interArea / minArea > 0.80) {
                            const keepCandidate = (candidate.score > existing.score) ||
                                (candidate.score === existing.score && candidate.area > existing.area);
                            if (keepCandidate) {
                                existing.dropped = true;
                            } else {
                                mergedOrDropped = true;
                            }
                            break;
                        }
                    }
                } catch (e) { }
            }
            if (mergedOrDropped) break;
        }

        if (!mergedOrDropped) {
            const newIdx = polyRecords.length;
            polyRecords.push(candidate);
            for (const key of cells) {
                if (!grid.has(key)) grid.set(key, []);
                grid.get(key).push(newIdx);
            }
        }
    }

    const uniquePolygons = polyRecords.filter(r => !r.dropped);
    const uniquePoints = [];
    for (const pt of pointFeatures) {
        const c = pt.geometry.coordinates;
        const key = `${Math.floor(c[0] / cellSize)},${Math.floor(c[1] / cellSize)}`;
        const bucket = grid.get(key);
        let insideExisting = false;
        if (bucket) {
            for (const idx of bucket) {
                const existing = polyRecords[idx];
                if (!existing || existing.dropped) continue;
                if (c[0] < existing.bbox[0] || c[0] > existing.bbox[2] || c[1] < existing.bbox[1] || c[1] > existing.bbox[3]) {
                    continue;
                }
                try {
                    if (turf.booleanPointInPolygon(pt, existing.feature)) {
                        insideExisting = true;
                        break;
                    }
                } catch (e) { }
            }
        }
        if (!insideExisting) {
            uniquePoints.push(pt);
        }
    }

    return {
        polygons: uniquePolygons,
        points: uniquePoints,
        totalChecked: outsideBboxCount + uniquePolygons.length + uniquePoints.length
    };
}

function computeZoneOverlapArea(buildingPoly, buildingArea, buildingBbox, zoneFeature, zoneBbox) {
    if (!zoneFeature || !zoneBbox || !bboxOverlaps(buildingBbox, zoneBbox)) return 0;
    try {
        const intersection = turf.intersect(buildingPoly, zoneFeature);
        if (intersection) {
            return turf.area(intersection);
        }
        return 0;
    } catch (e) {
        try {
            if (turf.booleanIntersects(buildingPoly, zoneFeature)) {
                const pt = turf.pointOnFeature(buildingPoly);
                if (turf.booleanPointInPolygon(pt, zoneFeature)) {
                    return buildingArea;
                }
                return Math.max(1, buildingArea * 0.1);
            }
        } catch (err) { }
        return 0;
    }
}

function matchesOverlapRule(overlapArea, buildingArea) {
    if (!Number.isFinite(overlapArea) || overlapArea <= 0 || buildingArea <= 0) return false;
    const ratio = overlapArea / buildingArea;
    if (overlapThreshold === 0) {
        return overlapArea > 0.5 || ratio > 0.005;
    }
    if (overlapThreshold === 0.5) {
        return ratio > 0.5;
    }
    return ratio >= overlapThreshold;
}

function formatBuildingTooltip(props) {
    if (!props || !props.zone) return '';
    const parts = [];
    const title = props.name || '';
    const rawType = props.amenity || (props.building && props.building !== 'yes' ? props.building : '');
    if (title && rawType) {
        parts.push(`${title} (${rawType})`);
    } else if (title) {
        parts.push(title);
    } else if (rawType) {
        parts.push(`Building (${rawType})`);
    } else {
        parts.push(props.isPointBuilding ? 'Building Point' : 'Building');
    }

    const detailParts = [`${props.zone} Zone`];
    if (Number.isFinite(props.overlapPct)) {
        detailParts.push(`${props.overlapPct}% overlap`);
    }
    if (Number.isFinite(props.buildingAreaM2)) {
        detailParts.push(`${Math.round(props.buildingAreaM2).toLocaleString()} m²`);
    }
    parts.push(detailParts.join(' • '));
    return parts.join(' — ');
}

function analyzeImpact(buildings) {
    showLoading(true, 'Analyzing impact...');

    setTimeout(() => {
        let redCount = 0;
        let orangeCount = 0;
        let yellowCount = 0;
        const affectedBuildings = [];

        let cumZones = currentCumulativeZones;
        if (!cumZones) {
            const grouped = { red: [], orange: [], yellow: [] };
            threatZonesGeoJSON.features.forEach(feature => {
                const key = getZoneColorKey(feature);
                if (key) grouped[key].push(feature);
            });
            const uRed = unionFeatures(grouped.red);
            const uOrange = unionFeatures(grouped.orange);
            const uYellow = unionFeatures(grouped.yellow);
            cumZones = {
                red: uRed,
                orange: unionFeatures([uRed, uOrange].filter(Boolean)),
                yellow: unionFeatures([uRed, uOrange, uYellow].filter(Boolean))
            };
        }

        const zoneEntries = {
            red: cumZones.red ? { feature: cumZones.red, bbox: turf.bbox(cumZones.red) } : null,
            orange: cumZones.orange ? { feature: cumZones.orange, bbox: turf.bbox(cumZones.orange) } : null,
            yellow: cumZones.yellow ? { feature: cumZones.yellow, bbox: turf.bbox(cumZones.yellow) } : null
        };

        const outerZoneBbox = zoneEntries.yellow
            ? zoneEntries.yellow.bbox
            : (zoneEntries.orange ? zoneEntries.orange.bbox : (zoneEntries.red ? zoneEntries.red.bbox : null));

        const deduped = deduplicateBuildingFeatures(buildings.features || [], outerZoneBbox);

        for (const rec of deduped.polygons) {
            const buildingPoly = rec.feature;
            const buildingArea = rec.area;
            const buildingBbox = rec.bbox;

            let matchedZone = null;
            let matchedOverlapArea = 0;

            if (zoneEntries.red) {
                const a = computeZoneOverlapArea(buildingPoly, buildingArea, buildingBbox, zoneEntries.red.feature, zoneEntries.red.bbox);
                if (matchesOverlapRule(a, buildingArea)) {
                    matchedZone = 'Red';
                    matchedOverlapArea = a;
                    redCount++;
                }
            }
            if (!matchedZone && zoneEntries.orange) {
                const a = computeZoneOverlapArea(buildingPoly, buildingArea, buildingBbox, zoneEntries.orange.feature, zoneEntries.orange.bbox);
                if (matchesOverlapRule(a, buildingArea)) {
                    matchedZone = 'Orange';
                    matchedOverlapArea = a;
                    orangeCount++;
                }
            }
            if (!matchedZone && zoneEntries.yellow) {
                const a = computeZoneOverlapArea(buildingPoly, buildingArea, buildingBbox, zoneEntries.yellow.feature, zoneEntries.yellow.bbox);
                if (matchesOverlapRule(a, buildingArea)) {
                    matchedZone = 'Yellow';
                    matchedOverlapArea = a;
                    yellowCount++;
                }
            }

            if (matchedZone) {
                const overlapPct = Math.min(100, Math.max(1, Math.round((matchedOverlapArea / buildingArea) * 100)));
                affectedBuildings.push({
                    type: 'Feature',
                    properties: Object.assign({}, buildingPoly.properties, {
                        zone: matchedZone,
                        overlapPct,
                        buildingAreaM2: buildingArea
                    }),
                    geometry: buildingPoly.geometry
                });
            }
        }

        for (const pt of deduped.points) {
            let matchedZone = null;
            try {
                if (zoneEntries.red && turf.booleanPointInPolygon(pt, zoneEntries.red.feature)) {
                    matchedZone = 'Red';
                    redCount++;
                } else if (zoneEntries.orange && turf.booleanPointInPolygon(pt, zoneEntries.orange.feature)) {
                    matchedZone = 'Orange';
                    orangeCount++;
                } else if (zoneEntries.yellow && turf.booleanPointInPolygon(pt, zoneEntries.yellow.feature)) {
                    matchedZone = 'Yellow';
                    yellowCount++;
                }
            } catch (e) { }

            if (matchedZone) {
                affectedBuildings.push({
                    type: 'Feature',
                    properties: Object.assign({}, pt.properties, {
                        zone: matchedZone,
                        isPointBuilding: true
                    }),
                    geometry: pt.geometry
                });
            }
        }

        if (buildingsLayer) map.removeLayer(buildingsLayer);
        if (affectedBuildings.length > 0) {
            buildingsLayer = L.geoJSON({ type: 'FeatureCollection', features: affectedBuildings }, {
                style: {
                    color: '#60a5fa',
                    weight: 1,
                    fillColor: '#3b82f6',
                    fillOpacity: 0.7
                },
                pointToLayer: function (feature, latlng) {
                    return L.circleMarker(latlng, {
                        radius: 4,
                        color: '#93c5fd',
                        weight: 1,
                        fillColor: '#3b82f6',
                        fillOpacity: 0.85
                    });
                },
                onEachFeature: function (feature, layer) {
                    const tooltip = formatBuildingTooltip(feature.properties);
                    if (tooltip) {
                        layer.bindTooltip(tooltip);
                    }
                }
            }).addTo(map);
        }

        const ruleLabel = overlapThreshold === 0 ? 'any overlap' : (overlapThreshold === 0.25 ? '≥25% overlap' : '>50% overlap');
        updateCounts(redCount, orangeCount, yellowCount);
        bindThreatZoneTooltips({ red: redCount, orange: orangeCount, yellow: yellowCount });
        statusMessage.style.color = '';
        statusMessage.textContent = `Analysis complete (${ruleLabel}): ${affectedBuildings.length} affected (${deduped.totalChecked} unique buildings checked via ${lastDataSourceLabel}).`;
        showLoading(false);
    }, 50);
}

function updateCounts(r, o, y) {
    countRed.textContent = r;
    countOrange.textContent = o;
    countYellow.textContent = y;
}

function resetZoneMetrics() {
    updateZoneMetrics({
        red: { maxDistText: '--', totalAreaText: '--', exclusiveAreaText: '--' },
        orange: { maxDistText: '--', totalAreaText: '--', exclusiveAreaText: '--' },
        yellow: { maxDistText: '--', totalAreaText: '--', exclusiveAreaText: '--' }
    });
}

function updateZoneMetrics(metrics) {
    if (!metrics) return;
    if (distRed) distRed.textContent = metrics.red.maxDistText;
    if (distOrange) distOrange.textContent = metrics.orange.maxDistText;
    if (distYellow) distYellow.textContent = metrics.yellow.maxDistText;
    if (areaTotalRed) areaTotalRed.textContent = metrics.red.totalAreaText;
    if (areaTotalOrange) areaTotalOrange.textContent = metrics.orange.totalAreaText;
    if (areaTotalYellow) areaTotalYellow.textContent = metrics.yellow.totalAreaText;
    if (areaExclRed) areaExclRed.textContent = metrics.red.exclusiveAreaText;
    if (areaExclOrange) areaExclOrange.textContent = metrics.orange.exclusiveAreaText;
    if (areaExclYellow) areaExclYellow.textContent = metrics.yellow.exclusiveAreaText;
}

function showLoading(show, text = 'Loading...') {
    if (show) {
        loadingIndicator.classList.remove('hidden');
        loadingText.textContent = text;
    } else {
        loadingIndicator.classList.add('hidden');
    }
}
