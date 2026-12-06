/*
 * AI OHS Innovation Lab — Indoor Air Quality & Thermal Stress Monitor
 * Module 04B: ESP32 Local HTTP Server (DHT22 + MQ-135)
 *
 * Compatible with: modules/AIR-QUALITY/indoor.html
 *
 * Wiring (ESP32 DevKit v1):
 *   DHT22:
 *     - VCC  -> 3.3V (3V3)
 *     - GND  -> GND
 *     - DATA -> GPIO 4 (D4, with 4.7k - 10k pull-up resistor to 3.3V if bare sensor)
 *
 *   MQ-135:
 *     - VCC  -> 5V (VIN) for internal heater
 *     - GND  -> GND
 *     - AO   -> GPIO 34 (D34 / ADC1_CH6; safe with Wi-Fi active)
 *       * Recommended: Use a 1k + 2k resistor voltage divider on AO -> GPIO 34
 *         so analog voltage never exceeds 3.3V, and set MQ135_USE_DIVIDER true.
 *
 * Required Arduino Libraries:
 *   - "DHT sensor library" by Adafruit
 *   - "Adafruit Unified Sensor" by Adafruit
 *   - Built-in ESP32 Core libraries: WiFi, WebServer, ESPmDNS, DNSServer, Preferences
 *
 * Fixed Hostname & Wi-Fi Setup Portal:
 *   - http://aiohs-aiihph.local/data       (JSON telemetry with CORS & PNA enabled)
 *   - http://aiohs-aiihph.local/           (Built-in live dashboard & calibration button)
 *   - http://aiohs-aiihph.local/wifi       (Scan & switch Wi-Fi networks without reflashing)
 *   - http://aiohs-aiihph.local/calibrate  (Re-zero clean-air MQ-135 baseline to 415 ppm)
 *   - Fallback Wi-Fi SoftAP (if saved Wi-Fi is unreachable):
 *       Open Wi-Fi SSID "AIOHS-AIIHPH" (no password) -> http://aiohs-aiihph.local/wifi or http://192.168.4.1/wifi
 */

#include <WiFi.h>
#include <WebServer.h>
#include <ESPmDNS.h>
#include <DNSServer.h>
#include <Preferences.h>
#include <DHT.h>
#include <math.h>

// -------------------- Wi-Fi & Host Configuration -------------
// Optional default Wi-Fi (overridden automatically once configured via /wifi page)
const char* DEFAULT_WIFI_SSID = "drarka.in";
const char* DEFAULT_WIFI_PASS = "arkaprabha@1985";

// Fixed text-based hostname (accessible as http://aiohs-aiihph.local)
const char* MDNS_HOST = "aiohs-aiihph";

// Fallback Access Point SSID (open Wi-Fi with no password; active automatically if saved Wi-Fi is unavailable)
const char* AP_SSID = "AIOHS-AIIHPH";

// -------------------- Sensor Configuration -------------------
#define DHTPIN     4
#define DHTTYPE    DHT22
#define MQ135_PIN  34   // ADC1 pin (GPIO 34) - works reliably alongside Wi-Fi

// Set to true if using the recommended 1k + 2k voltage divider on AO -> GPIO 34
#define MQ135_USE_DIVIDER false

// MQ-135 calibration constants
// Most blue MQ-135 breakout boards have a 1.0 kOhm onboard load resistor (marked "102")
const float MQ135_RLOAD        = 1.0f;         // Load resistor in kOhms
const float MQ135_PARA         = 116.6020682f; // Curve parameter A
const float MQ135_PARB         = 2.769034857f; // Curve exponent B
const float CLEAN_AIR_PPM      = 415.0f;       // Clean indoor CO2-eq baseline target
// Ratio Rs/R0 corresponding to 415 ppm: (415 / 116.6020682)^(-1 / 2.769034857)
const float CLEAN_AIR_RATIO    = 0.631305f;

// -------------------- Globals --------------------------------
DHT dht(DHTPIN, DHTTYPE);
WebServer server(80);
DNSServer dnsServer;
Preferences prefs;

bool apModeActive = false;
String activeWifiSsid = "";
unsigned long restartScheduledAt = 0;

unsigned long lastReadMs = 0;
const unsigned long SAMPLE_INTERVAL_MS = 1000; // 1s polling for responsive MQ-135 readings

float currentTempC     = 25.0f;
float currentHumidity  = 60.0f;
float currentHeatIndex = 25.2f;
int   currentMq135Ppm  = 415;
int   currentMq135Raw  = 0;
float currentMq135Mv   = 150.0f;
float smoothedMqMv     = 0.0f;
bool  mqFilterInit     = false;
bool  dhtValid         = false;

// Auto-baseline calibration state
float dynamicRZero             = 76.63f;
bool  baselineCalibrated       = false;
const unsigned long CAL_WARMUP_MS = 10000UL; // 10s initial stabilization after boot
const int CAL_TARGET_SAMPLES   = 5;
int   calSamplesCollected      = 0;
float calRsAccumulator         = 0.0f;

// -------------------- Helper Functions -----------------------
void sendCorsHeaders() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "*");
  server.sendHeader("Access-Control-Allow-Private-Network", "true");
  server.sendHeader("Cache-Control", "no-store");
}

String htmlEscape(const String& s) {
  String out;
  out.reserve(s.length() + 16);
  for (size_t i = 0; i < s.length(); i++) {
    char c = s[i];
    if (c == '&') out += "&amp;";
    else if (c == '<') out += "&lt;";
    else if (c == '>') out += "&gt;";
    else if (c == '"') out += "&quot;";
    else if (c == '\'') out += "&#39;";
    else out += c;
  }
  return out;
}

void sampleMq135Hardware(int &outRawAvg, float &outSensorMv) {
  const int samples = 24;
  long rawSum = 0;
  long mvSum = 0;
  for (int i = 0; i < samples; i++) {
    rawSum += analogRead(MQ135_PIN);
    mvSum += analogReadMilliVolts(MQ135_PIN);
    delay(2);
  }
  outRawAvg = (int)(rawSum / samples);
  float adcMv = (float)mvSum / (float)samples;
  if (MQ135_USE_DIVIDER) {
    adcMv *= 1.5f; // Undo 1k + 2k voltage divider (2/3 scaling)
  }
  outSensorMv = adcMv;
}

float computeRsFromMv(float sensorMv) {
  float clampedMv = sensorMv;
  if (clampedMv < 10.0f) clampedMv = 10.0f;
  if (clampedMv > 4950.0f) clampedMv = 4950.0f;
  float rs = ((5000.0f / clampedMv) - 1.0f) * MQ135_RLOAD;
  return (rs < 0.01f) ? 0.01f : rs;
}

int estimateMq135Ppm(float sensorMv) {
  float rs = computeRsFromMv(sensorMv);

  // Automatic clean-air baseline calibration shortly after startup
  if (!baselineCalibrated && millis() >= CAL_WARMUP_MS) {
    calRsAccumulator += rs;
    calSamplesCollected++;
    if (calSamplesCollected >= CAL_TARGET_SAMPLES) {
      float avgCleanRs = calRsAccumulator / (float)calSamplesCollected;
      dynamicRZero = avgCleanRs / CLEAN_AIR_RATIO;
      if (dynamicRZero < 0.1f) dynamicRZero = 0.1f;
      baselineCalibrated = true;
      Serial.print("[CAL] Auto-calibrated MQ-135 R0 = ");
      Serial.println(dynamicRZero, 2);
    }
  }

  float ratio = rs / dynamicRZero;
  float ppm = MQ135_PARA * powf(ratio, -MQ135_PARB);

  if (isnan(ppm) || isinf(ppm)) return (int)CLEAN_AIR_PPM;
  if (ppm < 300.0f) ppm = 300.0f;
  if (ppm > 10000.0f) ppm = 10000.0f;
  return (int)roundf(ppm);
}

void sampleSensors() {
  float h = dht.readHumidity();
  float t = dht.readTemperature(); // Celsius

  if (!isnan(t) && !isnan(h) && t > -40.0f && t < 85.0f && h >= 0.0f && h <= 100.0f) {
    currentTempC = t;
    currentHumidity = h;
    float hi = dht.computeHeatIndex(t, h, false); // false = Celsius
    currentHeatIndex = isnan(hi) ? t : hi;
    dhtValid = true;
  } else {
    dhtValid = false;
    Serial.println("[WARN] Failed to read from DHT22 sensor; retaining last valid values.");
  }

  int rawAvg = 0;
  float sensorMv = 0.0f;
  sampleMq135Hardware(rawAvg, sensorMv);
  currentMq135Raw = rawAvg;

  if (!mqFilterInit) {
    smoothedMqMv = sensorMv;
    mqFilterInit = true;
  } else {
    // Fast EMA for responsive gas detection without single-sample jitter
    smoothedMqMv = (0.45f * sensorMv) + (0.55f * smoothedMqMv);
  }
  currentMq135Mv = smoothedMqMv;
  currentMq135Ppm = estimateMq135Ppm(currentMq135Mv);
}

// -------------------- HTTP Handlers --------------------------
void handleCalibrate() {
  sendCorsHeaders();
  float rs = computeRsFromMv(currentMq135Mv);
  dynamicRZero = rs / CLEAN_AIR_RATIO;
  if (dynamicRZero < 0.1f) dynamicRZero = 0.1f;
  baselineCalibrated = true;
  currentMq135Ppm = estimateMq135Ppm(currentMq135Mv);

  char json[192];
  snprintf(
    json,
    sizeof(json),
    "{\"calibrated\":true,\"r0\":%.2f,\"mq135\":%d,\"mv\":%.1f,\"raw\":%d}",
    dynamicRZero,
    currentMq135Ppm,
    currentMq135Mv,
    currentMq135Raw
  );
  server.send(200, "application/json", json);
}

void handleData() {
  sendCorsHeaders();

  char json[360];
  snprintf(
    json,
    sizeof(json),
    "{\"temperature\":%.1f,\"humidity\":%.1f,\"heatIndex\":%.1f,\"mq135\":%d,\"raw\":%d,\"mv\":%.1f,\"r0\":%.2f,\"calibrated\":%s,\"dht_ok\":%s,\"mode\":\"%s\",\"uptime_s\":%lu}",
    currentTempC,
    currentHumidity,
    currentHeatIndex,
    currentMq135Ppm,
    currentMq135Raw,
    currentMq135Mv,
    dynamicRZero,
    baselineCalibrated ? "true" : "false",
    dhtValid ? "true" : "false",
    apModeActive ? "AP" : "STA",
    millis() / 1000UL
  );

  server.send(200, "application/json", json);
}

void handleOptions() {
  sendCorsHeaders();
  server.send(204, "text/plain", "");
}

void handleRoot() {
  sendCorsHeaders();
  String modeLabel = apModeActive
    ? ("Standalone AP (" + String(AP_SSID) + ")")
    : ("Wi-Fi STA (" + htmlEscape(activeWifiSsid) + " • " + WiFi.localIP().toString() + ")");

  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>";
  html += "<title>AIOHS-AIIHPH ESP32 IAQ Node</title>";
  html += "<style>body{font-family:system-ui,sans-serif;max-width:660px;margin:1.75rem auto;padding:0 1rem;background:#f8fafc;color:#0f172a}";
  html += ".card{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:1.25rem;box-shadow:0 4px 16px rgba(15,23,42,.06)}";
  html += ".grid{display:grid;grid-template-columns:1fr 1fr;gap:.75rem;margin:1rem 0}.box{background:#f1f5f9;padding:.85rem;border-radius:10px}";
  html += ".val{font-size:1.5rem;font-weight:700}.row{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.85rem}";
  html += ".btn{background:#0d9488;color:#fff;border:0;padding:.62rem 1rem;border-radius:8px;cursor:pointer;font-weight:600;text-decoration:none;font-size:.9rem}";
  html += ".btn.sec{background:#1e3a8a}</style></head><body>";
  html += "<div class='card'><h2>AI OHS Lab — Live ESP32 IAQ Node</h2>";
  html += "<p style='margin:.35rem 0;color:#475569;font-size:.9rem'>Network: <strong>" + modeLabel + "</strong></p>";
  html += "<p style='margin:.35rem 0;font-size:.9rem'>JSON Endpoint: <a href='/data'><code>http://aiohs-aiihph.local/data</code></a></p>";
  html += "<div class='grid'>";
  html += "<div class='box'><div>Temperature</div><div class='val' id='t'>" + String(currentTempC, 1) + " &deg;C</div></div>";
  html += "<div class='box'><div>Humidity</div><div class='val' id='h'>" + String(currentHumidity, 1) + " %</div></div>";
  html += "<div class='box'><div>Heat Index</div><div class='val' id='hi'>" + String(currentHeatIndex, 1) + " &deg;C</div></div>";
  html += "<div class='box'><div>MQ-135 Gas</div><div class='val' id='mq'>" + String(currentMq135Ppm) + " ppm</div><small id='raw'>raw " + String(currentMq135Raw) + " | " + String(currentMq135Mv, 0) + " mV</small></div>";
  html += "</div><div class='row'>";
  html += "<button class='btn' onclick=\"fetch('/calibrate').then(()=>poll())\">Calibrate Clean Air (415 ppm)</button>";
  html += "<a class='btn sec' href='/wifi'>Change Wi-Fi Network</a>";
  html += "</div>";
  html += "<script>async function poll(){try{const r=await fetch('/data',{cache:'no-store'});const d=await r.json();";
  html += "document.getElementById('t').innerHTML=d.temperature.toFixed(1)+' &deg;C';";
  html += "document.getElementById('h').textContent=d.humidity.toFixed(1)+' %';";
  html += "document.getElementById('hi').innerHTML=d.heatIndex.toFixed(1)+' &deg;C';";
  html += "document.getElementById('mq').textContent=d.mq135+' ppm';";
  html += "document.getElementById('raw').textContent='raw '+d.raw+' | '+Math.round(d.mv)+' mV';}catch(e){}}setInterval(poll,1500);</script>";
  html += "</div></body></html>";
  server.send(200, "text/html", html);
}

void handleWifiPage() {
  sendCorsHeaders();
  int n = WiFi.scanNetworks();

  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>";
  html += "<title>Wi-Fi Setup — AIOHS-AIIHPH</title>";
  html += "<style>body{font-family:system-ui,sans-serif;max-width:540px;margin:1.5rem auto;padding:0 1rem;background:#f8fafc;color:#0f172a}";
  html += ".card{background:#fff;border:1px solid #cbd5e1;border-radius:14px;padding:1.25rem;box-shadow:0 4px 16px rgba(15,23,42,.06)}";
  html += "label{display:block;font-size:.82rem;font-weight:700;margin:.85rem 0 .25rem;color:#334155}";
  html += "input{width:100%;box-sizing:border-box;padding:.6rem .75rem;border:1px solid #cbd5e1;border-radius:8px;font-size:.95rem}";
  html += ".nets{display:flex;flex-direction:column;gap:.4rem;margin:.6rem 0 1rem;max-height:220px;overflow-y:auto}";
  html += ".net{display:flex;justify-content:space-between;align-items:center;padding:.5rem .7rem;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;cursor:pointer;font-size:.88rem;text-align:left}";
  html += ".net:hover{border-color:#0d9488;background:#f0fdfa}";
  html += ".btn{width:100%;margin-top:1rem;background:#0d9488;color:#fff;border:0;padding:.72rem;border-radius:8px;font-weight:700;font-size:.95rem;cursor:pointer}";
  html += ".btn.danger{background:#dc2626;margin-top:.55rem}.back{display:inline-block;margin-top:.9rem;color:#0284c7;font-size:.88rem;font-weight:600;text-decoration:none}</style></head><body>";
  html += "<div class='card'><h2>ESP32 Wi-Fi Setup</h2>";
  html += "<p style='color:#475569;font-size:.86rem;margin:.25rem 0 .75rem'>Pick your new Wi-Fi network below (or type it) so the ESP32 connects to the same Wi-Fi as your computer.</p>";

  html += "<div class='nets'>";
  if (n <= 0) {
    html += "<div style='color:#64748b;font-size:.85rem'>No networks found. Enter SSID manually below.</div>";
  } else {
    for (int i = 0; i < n; i++) {
      String ssid = WiFi.SSID(i);
      if (ssid.length() == 0) continue;
      String safeSsid = htmlEscape(ssid);
      String lock = (WiFi.encryptionType(i) == WIFI_AUTH_OPEN) ? "Open" : "Secured";
      html += "<button type='button' class='net' onclick=\"document.getElementById('ssid').value=this.dataset.ssid\" data-ssid='" + safeSsid + "'>";
      html += "<span><strong>" + safeSsid + "</strong></span>";
      html += "<span style='color:#64748b;font-size:.78rem'>" + String(WiFi.RSSI(i)) + " dBm • " + lock + "</span></button>";
    }
  }
  html += "</div>";
  WiFi.scanDelete();

  html += "<form method='POST' action='/wifi/save'>";
  html += "<label for='ssid'>Wi-Fi Network Name (SSID)</label>";
  html += "<input id='ssid' name='ssid' type='text' required value='" + htmlEscape(activeWifiSsid) + "' placeholder='Enter Wi-Fi SSID' />";
  html += "<label for='pass'>Wi-Fi Password (leave blank if Open)</label>";
  html += "<input id='pass' name='pass' type='password' placeholder='Enter Wi-Fi password' />";
  html += "<button class='btn' type='submit'>Save &amp; Connect</button>";
  html += "</form>";

  html += "<form method='POST' action='/wifi/reset'>";
  html += "<button class='btn danger' type='submit'>Forget Saved Wi-Fi (Use Standalone AP)</button>";
  html += "</form>";
  html += "<a class='back' href='/'>&larr; Back to Live Telemetry</a>";
  html += "</div></body></html>";

  server.send(200, "text/html", html);
}

void handleWifiSave() {
  sendCorsHeaders();
  String newSsid = server.arg("ssid");
  String newPass = server.arg("pass");
  newSsid.trim();

  if (newSsid.length() == 0) {
    server.send(400, "text/html", "<h3>SSID cannot be empty. <a href='/wifi'>Go back</a></h3>");
    return;
  }

  prefs.begin("iaq_wifi", false);
  prefs.putString("ssid", newSsid);
  prefs.putString("pass", newPass);
  prefs.end();

  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'>";
  html += "<title>Connecting...</title></head><body style='font-family:system-ui,sans-serif;max-width:520px;margin:2rem auto;padding:1rem'>";
  html += "<h2>Wi-Fi Saved!</h2>";
  html += "<p>ESP32 is rebooting and connecting to <strong>" + htmlEscape(newSsid) + "</strong>.</p>";
  html += "<p>Switch your computer back to <strong>" + htmlEscape(newSsid) + "</strong>, then open <code>http://aiohs-aiihph.local/data</code> or refresh the dashboard in Chrome.</p>";
  html += "<p style='color:#64748b;font-size:.85rem'>If that Wi-Fi is unreachable, the ESP32 automatically falls back to <code>AIOHS-AIIHPH</code>.</p>";
  html += "</body></html>";

  server.send(200, "text/html", html);
  restartScheduledAt = millis() + 1500UL;
}

void handleWifiReset() {
  sendCorsHeaders();
  prefs.begin("iaq_wifi", false);
  prefs.clear();
  prefs.end();

  String html = "<!DOCTYPE html><html><head><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'></head>";
  html += "<body style='font-family:system-ui,sans-serif;max-width:520px;margin:2rem auto;padding:1rem'>";
  html += "<h2>Saved Wi-Fi Cleared</h2>";
  html += "<p>ESP32 is rebooting into standalone AP mode (<strong>" + String(AP_SSID) + "</strong>).</p>";
  html += "</body></html>";

  server.send(200, "text/html", html);
  restartScheduledAt = millis() + 1500UL;
}

void startMdnsService() {
  if (MDNS.begin(MDNS_HOST)) {
    MDNS.addService("http", "tcp", 80);
    Serial.print("mDNS active: http://");
    Serial.print(MDNS_HOST);
    Serial.println(".local/data");
  } else {
    Serial.println("[WARN] mDNS failed to start.");
  }
}

void connectWifiOrFallbackAp() {
  prefs.begin("iaq_wifi", true);
  String savedSsid = prefs.getString("ssid", "");
  String savedPass = prefs.getString("pass", "");
  prefs.end();

  String targetSsid = savedSsid;
  String targetPass = savedPass;

  if (targetSsid.length() == 0 && strlen(DEFAULT_WIFI_SSID) > 0 && strcmp(DEFAULT_WIFI_SSID, "YOUR_WIFI_SSID") != 0) {
    targetSsid = String(DEFAULT_WIFI_SSID);
    targetPass = String(DEFAULT_WIFI_PASS);
  }

  activeWifiSsid = targetSsid;

  if (targetSsid.length() > 0) {
    WiFi.mode(WIFI_STA);
    WiFi.setHostname(MDNS_HOST);
    WiFi.begin(targetSsid.c_str(), targetPass.c_str());
    Serial.print("Connecting to Wi-Fi (");
    Serial.print(targetSsid);
    Serial.print(")");

    unsigned long startWait = millis();
    while (WiFi.status() != WL_CONNECTED && (millis() - startWait) < 12000UL) {
      delay(400);
      Serial.print(".");
    }
    Serial.println();
  }

  if (WiFi.status() == WL_CONNECTED) {
    apModeActive = false;
    Serial.print("Wi-Fi connected! Local IP: ");
    Serial.println(WiFi.localIP());
    startMdnsService();
    Serial.println("Wi-Fi setup portal: http://aiohs-aiihph.local/wifi");
  } else {
    apModeActive = true;
    Serial.println("Starting standalone SoftAP mode (connect to AIOHS-AIIHPH to configure Wi-Fi or read live data)...");
    WiFi.disconnect(false);
    WiFi.mode(WIFI_AP_STA); // Keep STA active so /wifi can scan nearby networks!
    WiFi.softAP(AP_SSID);    // Open Wi-Fi (no password)
    delay(150);

    IPAddress apIp = WiFi.softAPIP();
    // Resolve aiohs-aiihph.local (and captive queries) directly to 192.168.4.1 on SoftAP
    dnsServer.start(53, "*", apIp);
    startMdnsService();

    Serial.print("SoftAP SSID (Open, no password): ");
    Serial.println(AP_SSID);
    Serial.print("SoftAP IP: ");
    Serial.println(apIp);
    Serial.println("Setup Wi-Fi: http://aiohs-aiihph.local/wifi  OR  http://192.168.4.1/wifi");
  }
}

// -------------------- Arduino Entry Points -------------------
void setup() {
  Serial.begin(115200);
  delay(200);

  analogReadResolution(12);
  analogSetPinAttenuation(MQ135_PIN, ADC_11db); // Full ~0-3.3V ADC range

  dht.begin();
  sampleSensors();

  connectWifiOrFallbackAp();

  server.on("/", HTTP_GET, handleRoot);
  server.on("/data", HTTP_GET, handleData);
  server.on("/data", HTTP_OPTIONS, handleOptions);
  server.on("/calibrate", HTTP_GET, handleCalibrate);
  server.on("/calibrate", HTTP_OPTIONS, handleOptions);
  server.on("/wifi", HTTP_GET, handleWifiPage);
  server.on("/wifi/save", HTTP_POST, handleWifiSave);
  server.on("/wifi/reset", HTTP_POST, handleWifiReset);
  server.onNotFound([]() {
    if (apModeActive) {
      server.sendHeader("Location", "http://192.168.4.1/wifi", true);
      server.send(302, "text/plain", "");
    } else {
      server.send(404, "text/plain", "Not found");
    }
  });
  server.begin();

  Serial.println("HTTP server started on port 80 (/data, /wifi, /calibrate).");
}

void loop() {
  if (apModeActive) {
    dnsServer.processNextRequest();
  }
  server.handleClient();

  if (restartScheduledAt > 0 && millis() >= restartScheduledAt) {
    delay(100);
    ESP.restart();
  }

  unsigned long now = millis();
  if (now - lastReadMs >= SAMPLE_INTERVAL_MS) {
    lastReadMs = now;
    sampleSensors();
  }
}
