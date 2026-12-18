/* Evidence-Based Workplace First Aid Guidelines
 * Aligned with MoHFW India / ICMR STWs, Indian Red Cross Society,
 * St. John Ambulance, and ILCOR/AHA First Aid Consensus Guidelines.
 */

const CATEGORY_META = {
  all: { label: 'All Topics', badge: 'All' },
  critical: { label: 'Critical', badge: 'Life-Threatening' },
  injury: { label: 'Injuries & Burns', badge: 'Injury / Burn' },
  'bite-poison': { label: 'Bites & Poisoning', badge: 'Bite / Toxic' },
  'medical-env': { label: 'Medical & Environment', badge: 'Medical / Heat' },
  statutory: { label: 'OSHWC Law', badge: 'Statutory' }
};

// Crisp offline-ready inline SVG icons (24x24, Lucide-style)
const ICON_SVGS = {
  clipboard: '<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>',
  ambulance: '<path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5v8h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/><path d="M8 9v4M6 11h4"/>',
  scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
  mountain: '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/><path d="m4.14 15.08 2.86-2.86 3 3 2.5-2.5"/>',
  alertShield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4M12 16h.01"/>',
  spine: '<path d="M12 2v20"/><path d="M8 5h8M7 9h10M8 13h8M7 17h10"/>',
  ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
  noseBleed: '<path d="M12 2s5 5.2 5 9a5 5 0 0 1-10 0c0-3.8 5-9 5-9z"/><path d="M12 17v4M10 19h4"/>',
  droplet: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/><path d="M12 10v6M9 13h6"/>',
  flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  flask: '<path d="M10 2v6.5L4.7 19.2A2 2 0 0 0 6.5 22h11a2 2 0 0 0 1.8-2.8L14 8.5V2"/><path d="M8.5 2h7M7 16h10"/>',
  lungs: '<path d="M12 4v10"/><path d="M12 9c-2-1-4-1-5.5 1S4 15 4 17a3 3 0 0 0 5 2c1.2-.8 2-2.2 2-4"/><path d="M12 9c2-1 4-1 5.5 1S20 15 20 17a3 3 0 0 1-5 2c-1.2-.8-2-2.2-2-4"/>',
  heartCrack: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="m12 10-2 3h4l-2 3"/>',
  choking: '<circle cx="12" cy="5" r="3"/><path d="M12 8v5"/><path d="M7 13h10"/><path d="M8 21l2-5M16 21l-2-5"/><path d="M18 8l3-2M18 11h3"/>',
  seizure: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  bandage: '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/>',
  heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  aed: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M13 7 8 13h4l-1 4 5-6h-4l1-4z"/>',
  water: '<path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="4" cy="8" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/>',
  waves: '<path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  plugZap: '<path d="M12 22v-5"/><path d="M9 8V2M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>',
  faint: '<circle cx="12" cy="12" r="10"/><path d="M8 9h2M14 9h2M9 16c1.5-1 4.5-1 6 0"/>',
  thermometer: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/><path d="M12 15v-5"/>',
  snowflake: '<path d="M12 2v20M2 12h20"/><path d="m4.93 4.93 14.14 14.14M19.07 4.93 4.93 19.07"/>',
  headInjury: '<path d="M12 2a8 8 0 0 0-8 8v4l-1 2h4v4h10v-4a8 8 0 0 0-5-14z"/><path d="M9 10h6M10 7l4 4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2m-7.07-2.93 1.41-1.41m11.32-11.32 1.41-1.41M2 12h2m16 0h2m-2.93 7.07-1.41-1.41M6.34 6.34 4.93 4.93"/>',
  glucose: '<path d="M12 2v20M2 12h20"/><rect x="5" y="5" width="14" height="14" rx="4"/>',
  skull: '<circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><path d="M8 20v2h8v-2"/><path d="m12.5 17-.5-1-.5 1h1z"/><path d="M16 20a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20"/>',
  snake: '<path d="M4 18c0-2.5 2-4 5-4h6c2.5 0 4-1.5 4-3.5S17.5 7 15 7H9a3 3 0 0 1 0-6h3"/><circle cx="13" cy="3" r="0.8" fill="currentColor"/><path d="M17 18h3M18.5 16.5v3"/>',
  brain: '<path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/>',
  biohazard: '<circle cx="12" cy="12" r="2.5"/><path d="M12 2a4.5 4.5 0 0 0-3.5 7.3M12 2a4.5 4.5 0 0 1 3.5 7.3"/><path d="M3.5 16.5a4.5 4.5 0 0 0 8 2.5M20.5 16.5a4.5 4.5 0 0 1-8 2.5"/>',
  gas: '<path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M8 19h8M10 22h4"/>',
  bone: '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
  bug: '<rect x="8" y="6" width="8" height="14" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',
  dizzy: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><circle cx="12" cy="12" r="2"/>',
  scale: '<path d="M12 3v18M5 21h14"/><path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>'
};

function renderIconSVG(key, className = 'topic-svg-icon') {
  const path = ICON_SVGS[key] || ICON_SVGS.clipboard;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

const firstAidData = {
  en: [
    {
      id: 1, category: 'critical', severity: 'critical', iconKey: 'clipboard', icon: '📋',
      title: 'General Guidelines of Any First Aid',
      keywords: 'scene safety check call 112 help emergency basics golden rules',
      do: [
        'Check scene safety first — make sure there is no ongoing danger to you or the victim',
        'Stay calm, reassure the person, and call 112 (Emergency) or site medical team immediately',
        'Ask bystanders for help and send someone to guide the ambulance and bring the first aid kit or AED',
        'Use gloves or barrier protection whenever handling blood or body fluids',
        'Monitor responsiveness and breathing continuously until professional help takes over',
        'If the person is unresponsive and not breathing normally, start CPR immediately and use an AED if available'
      ],
      dont: [
        "Don't rush into an unsafe scene (electricity, fire, traffic, toxic gas, or unstable structure)",
        "Don't panic, crowd around the victim, or block fresh air and ambulance access",
        "Don't move the person unless there is immediate life-threatening danger",
        "Don't give food, water, or medicines to anyone who is drowsy, confused, or unconscious",
        "Don't perform procedures you are unsure about — call 112 and keep monitoring"
      ]
    },
    {
      id: 2, category: 'injury', severity: 'critical', iconKey: 'ambulance', icon: '🚑',
      title: 'Abdominal Injury',
      keywords: 'stomach belly trauma stab impaled internal bleeding organs',
      do: [
        'Call 112 immediately and keep the person lying flat (or with knees slightly bent if comfortable)',
        'Cover the wound loosely with a clean, damp, sterile dressing or clean cloth',
        'If an object is impaled, leave it in place and pad carefully around it to prevent movement',
        'Watch for signs of shock (pale cold skin, rapid weak pulse, dizziness) and keep the person warm',
        'Monitor breathing continuously until ambulance arrives',
        'If unresponsive and not breathing normally, start CPR immediately and use an AED if available'
      ],
      dont: [
        "Don't give food, water, or oral painkillers (emergency surgery may be needed)",
        "Don't push protruding internal organs back inside the abdomen",
        "Don't remove any embedded or impaled object",
        "Don't apply heavy direct pressure over protruding organs or an impaled object"
      ]
    },
    {
      id: 3, category: 'injury', severity: 'critical', iconKey: 'scissors', icon: '✂️',
      title: 'Traumatic Amputation',
      keywords: 'severed finger limb hand cut off machine accident bleeding',
      do: [
        'Call 112 immediately — traumatic amputation is a life-threatening emergency',
        'Control bleeding firmly with direct pressure using clean gauze/cloth; elevate if tolerated',
        'If life-threatening limb bleeding does not stop with pressure, apply a proper tourniquet above the wound and record the time',
        'Wrap the severed part gently in clean, slightly damp sterile gauze and place inside a sealed clean plastic bag',
        'Put that sealed bag inside a second bag or container with ice and water to keep it cool (NOT frozen)',
        'Send the labeled bag along with the patient to the hospital; monitor for shock and start CPR if not breathing normally'
      ],
      dont: [
        "Don't place the amputated part directly on ice or dry ice (causes frostbite damage)",
        "Don't soak, scrub, or wash the severed part in water or disinfectants",
        "Don't try to reattach the part or give food/drinks",
        "Don't loosen a tourniquet once applied — leave removal to hospital doctors"
      ]
    },
    {
      id: 4, category: 'medical-env', severity: 'urgent', iconKey: 'mountain', icon: '🏔️',
      title: 'Altitude Related Sickness',
      keywords: 'AMS HACE HAPE mountain high altitude hypoxia headache breathless',
      do: [
        'Stop ascending immediately and rest as soon as symptoms appear (headache, nausea, dizziness, fatigue)',
        'Descend to a lower altitude urgently if symptoms worsen, persist, or include breathlessness at rest, cough, or confusion',
        'Give supplemental oxygen if available and keep the person warm and protected from wind',
        'Offer small sips of water or ORS if the person is fully alert and able to swallow safely',
        'Seek urgent medical evaluation for suspected HAPE (lung) or HACE (brain swelling)',
        'If unresponsive and not breathing normally, start CPR immediately'
      ],
      dont: [
        "Don't climb higher while having any altitude sickness symptoms",
        "Don't dismiss severe breathlessness, pink frothy sputum, staggering, or confusion",
        "Don't give alcohol, sedatives, or sleeping pills",
        "Don't leave the affected person alone to descend or sleep"
      ]
    },
    {
      id: 5, category: 'critical', severity: 'critical', iconKey: 'alertShield', icon: '🛡️',
      title: 'Anaphylaxis (Severe Allergic Reaction)',
      keywords: 'allergy epipen adrenaline swelling throat breathing hives bee sting',
      do: [
        'Call 112 immediately for swelling of face/lips/tongue, throat tightness, wheezing, dizziness, or widespread hives',
        'Help the person use their prescribed epinephrine auto-injector (EpiPen) into the outer mid-thigh immediately if available',
        'Have the person lie flat with legs elevated (sit upright only if severe breathing difficulty; turn on side if vomiting)',
        'Loosen tight clothing and keep the person calm and warm',
        'Note the time epinephrine was given; a second dose may be needed after 5–15 minutes if symptoms do not improve',
        'Monitor breathing continuously; if unresponsive and not breathing normally, start CPR immediately'
      ],
      dont: [
        "Don't delay epinephrine or calling 112 while waiting for antihistamines to work",
        "Don't force the person to stand up or walk suddenly (risk of dangerous blood pressure drop)",
        "Don't give oral medicines, food, or water if throat is swelling or swallowing is difficult",
        "Don't leave the person alone even if symptoms seem to ease temporarily"
      ]
    },
    {
      id: 6, category: 'injury', severity: 'critical', iconKey: 'spine', icon: '🦴',
      title: 'Backbone / Spinal Injury',
      keywords: 'neck back fall fracture paralysis helmet spine immobilize',
      do: [
        'Call 112 immediately if injury follows a fall from height, vehicle crash, diving, or heavy blow to head/back',
        'Keep the person completely still in the position found unless there is immediate danger (fire, flood, toxic gas)',
        'Gently stabilize the head and neck in line using both hands to prevent twisting or bending',
        'Reassure the person to look straight ahead and not turn their head when answering questions',
        'Cover with a blanket to maintain body temperature and monitor breathing',
        'If unresponsive and not breathing normally, carefully open airway using jaw-thrust if trained and start CPR'
      ],
      dont: [
        "Don't lift, sit up, drag, or turn the person unless life is in immediate danger",
        "Don't twist, bend, or pull the head, neck, or back",
        "Don't remove a motorcycle/safety helmet unless it blocks breathing/CPR",
        "Don't give food or water while awaiting emergency transport"
      ]
    },
    {
      id: 7, category: 'injury', severity: 'urgent', iconKey: 'ear', icon: '👂',
      title: 'Bleeding from Ear',
      keywords: 'ear trauma head injury clear fluid CSF skull fracture',
      do: [
        'Call 112 immediately if bleeding follows a head blow, blast, fall, or includes watery/clear fluid',
        'Help the person rest with the bleeding ear tilted slightly downward so fluid can drain freely',
        'Cover the ear loosely with a sterile gauze pad or clean cloth — do NOT plug it',
        'Monitor alertness, speech, pupils, and breathing for signs of serious head injury',
        'Keep the person calm, still, and protect the neck if trauma is suspected',
        'If unresponsive and not breathing normally, start CPR immediately'
      ],
      dont: [
        "Don't pack cotton, gauze, or fingers inside the ear canal",
        "Don't tilt the head backward or try to stop drainage by applying pressure",
        "Don't wash or pour drops/oil into the injured ear",
        "Don't ignore headache, vomiting, confusion, or drowsiness after ear bleeding"
      ]
    },
    {
      id: 8, category: 'injury', severity: 'standard', iconKey: 'noseBleed', icon: '👃',
      title: 'Bleeding from Nose (Epistaxis)',
      keywords: 'nosebleed epistaxis blood nose pinch',
      do: [
        'Sit the person upright and lean slightly forward so blood drains out rather than down the throat',
        'Pinch the SOFT part of the nose (just below the bony bridge) firmly and continuously for 10–15 minutes',
        'Ask the person to breathe calmly through the mouth and spit out any blood pooling in the mouth',
        'Apply a wrapped cold compress to the bridge of the nose or back of the neck for comfort',
        'Seek urgent medical care if bleeding lasts longer than 20 minutes, is heavy, or follows a head injury'
      ],
      dont: [
        "Don't tilt the head backward or lie flat (blood can cause choking or vomiting)",
        "Don't release pressure repeatedly before 10 minutes to peek if bleeding stopped",
        "Don't pack tissues or cotton deeply inside the nostrils",
        "Don't blow, pick, or rub the nose for several hours after bleeding stops"
      ]
    },
    {
      id: 9, category: 'injury', severity: 'critical', iconKey: 'droplet', icon: '🩸',
      title: 'Bleeding from Wound',
      keywords: 'hemorrhage severe blood cut pressure bandage tourniquet shock',
      do: [
        'Wear gloves if available and expose the wound to see where bleeding is coming from',
        'Apply firm, continuous direct pressure with a sterile dressing or clean cloth',
        'If blood soaks through, place MORE clean layers directly on top and keep pressing firmly',
        'For severe life-threatening limb bleeding uncontrolled by pressure, apply a proper tourniquet 5–7 cm above the wound (not on a joint) and note the time',
        'Call 112 for severe bleeding, deep wounds, or signs of shock; keep the person lying warm and flat',
        'If unresponsive and not breathing normally, start CPR immediately'
      ],
      dont: [
        "Don't lift or remove the blood-soaked first dressing (it disturbs forming clots)",
        "Don't remove deeply embedded objects — pad around them and press gently around edges",
        "Don't apply mud, coffee, turmeric, ash, or tight improvised cords/wires",
        "Don't remove a tourniquet once applied — hand over time of placement to doctors"
      ]
    },
    {
      id: 10, category: 'injury', severity: 'urgent', iconKey: 'flame', icon: '🔥',
      title: 'Burn Related Injury',
      keywords: 'thermal fire scald hot water steam blisters burn',
      do: [
        'Move the person away from the heat source safely (Stop, Drop, and Roll if clothing is on fire)',
        'Cool the burn immediately under COOL (not ice-cold) running water for a full 20 minutes',
        'Gently remove rings, watches, belts, and loose clothing near the burn BEFORE swelling starts',
        'After cooling, cover loosely with a clean, non-fluffy sterile dressing or clean plastic cling film',
        'Seek urgent medical care for large burns (>palm size), deep/charred/white burns, electrical/chemical burns, or burns on face, hands, feet, joints, or genitals',
        'Keep the rest of the body warm to prevent hypothermia, and call 112 for severe burns'
      ],
      dont: [
        "Don't apply ice or ice-cold water directly on the burn (deepens tissue injury)",
        "Don't apply butter, oil, ghee, toothpaste, turmeric, ink, egg, or home ointments",
        "Don't pop or break blisters (increases infection risk)",
        "Don't peel away clothing or material stuck to burned skin"
      ]
    },
    {
      id: 11, category: 'injury', severity: 'critical', iconKey: 'flask', icon: '🧪',
      title: 'Chemical Burn',
      keywords: 'acid alkali caustic lime cement splash skin burn SDS',
      do: [
        'Protect yourself first with chemical-resistant gloves/eye protection before touching contaminated clothing',
        'If the chemical is a DRY powder (e.g., dry lime, cement, caustic soda), gently brush it off first before adding water',
        'Flush the affected area continuously with large amounts of cool running water for at least 20 minutes (longer for alkalis/acids)',
        'Carefully remove contaminated clothing, shoes, and jewelry while flushing',
        'Call 112 / medical team immediately and keep the chemical label or SDS (Safety Data Sheet) ready for doctors',
        'Cover loosely with a clean dry dressing after thorough flushing and monitor breathing'
      ],
      dont: [
        "Don't try to neutralize an acid with alkali or vice versa (creates dangerous heat reaction)",
        "Don't use hot water, rub the skin, or apply ointments, oil, or creams",
        "Don't flush dry reactive powder before brushing off loose particles",
        "Don't delay medical evaluation — some chemicals cause delayed deep injury"
      ]
    },
    {
      id: 12, category: 'critical', severity: 'critical', iconKey: 'lungs', icon: '🫁',
      title: 'Breathing Difficulties (Asthma / Dyspnea)',
      keywords: 'shortness of breath asthma inhaler wheezing respiratory distress',
      do: [
        'Call 112 immediately if lips/face turn blue, person cannot speak full sentences, looks exhausted, or symptoms worsen rapidly',
        'Help the person sit upright leaning slightly forward (tripod position) to ease breathing',
        'Loosen tight collars, ties, belts, or waistbands and keep the environment calm and well-ventilated',
        'If the person has a prescribed rescue inhaler (salbutamol), help them take it (using a spacer if available)',
        'Encourage slow, steady breaths through pursed lips and reassure them calmly',
        'If the person becomes unresponsive and stops breathing normally, start CPR immediately'
      ],
      dont: [
        "Don't force the person to lie flat on their back",
        "Don't give food, water, or someone else's inhaler/medication",
        "Don't crowd around or shout at the patient (anxiety worsens breathlessness)",
        "Don't leave the person unattended even for a moment"
      ]
    },
    {
      id: 13, category: 'critical', severity: 'critical', iconKey: 'heartCrack', icon: '💔',
      title: 'Chest Pain (Suspected Heart Attack)',
      keywords: 'heart attack cardiac angina pressure left arm jaw sweat aspirin 112',
      do: [
        'Call 112 immediately — never wait to see if chest pain, pressure, or squeezing fades away',
        'Stop all physical work and help the person sit comfortably half-upright (knees bent, back supported)',
        'Loosen tight clothing around the neck, chest, and waist; keep them calm and quiet',
        'Ask if they take prescribed heart medicine (e.g., nitroglycerin) and assist them to use their own dose',
        'Only if advised by emergency doctor/protocol, give 300–325 mg plain aspirin to CHEW (only if fully conscious, no allergy, and no history of active stomach bleeding/ulcer)',
        'Be ready with an AED and start CPR immediately if the person collapses and stops breathing normally'
      ],
      dont: [
        "Don't let the person walk to the vehicle, drive themselves, or exert at all",
        "Don't ignore pain spreading to arm, shoulder, neck, jaw, back, or upper stomach with sweating/nausea",
        "Don't give aspirin if the person is allergic, drowsy, vomiting, or bleeding",
        "Don't give food, tea, coffee, or heavy drinks"
      ]
    },
    {
      id: 14, category: 'critical', severity: 'critical', iconKey: 'choking', icon: '😮‍💨',
      title: 'Airway Obstruction (Choking)',
      keywords: 'choking heimlich back blows abdominal thrusts food stuck airway',
      do: [
        'Ask "Are you choking?" — if they can speak or cough strongly, encourage them to keep coughing and stay with them',
        'If they CANNOT speak, cough, or breathe, call 112 immediately and act fast',
        'Stand to the side/behind, bend the person leaning forward, and give 5 firm back blows between the shoulder blades with the heel of your hand',
        'If still blocked, give 5 abdominal thrusts (Heimlich maneuver) just above the navel, pulling sharply inward and upward (use CHEST thrusts for pregnant or very large adults)',
        'Alternate 5 back blows and 5 abdominal/chest thrusts until the object clears or help arrives',
        'If the person becomes unconscious, gently lower them to the floor and start CPR immediately (look in mouth only before breaths if you see the object)'
      ],
      dont: [
        "Don't slap on the back while the person is standing straight upright or lying down (object can lodge deeper)",
        "Don't blindly sweep fingers inside the mouth (pushes object further down)",
        "Don't offer water or food to wash the object down",
        "Don't interrupt effective coughing if the person can breathe"
      ]
    },
    {
      id: 15, category: 'medical-env', severity: 'urgent', iconKey: 'seizure', icon: '⚡',
      title: 'Convulsion (Seizure / Fits)',
      keywords: 'epilepsy seizure fit shaking jerking tongue recovery position',
      do: [
        'Stay calm, clear sharp/hard objects away from the person, and cushion their head with folded cloth',
        'Loosen tight neckwear and TIME the seizure carefully with a watch/phone',
        'Call 112 if the seizure lasts MORE than 5 minutes, repeats without waking, happens in water, or involves injury, pregnancy, diabetes, or a first-ever seizure',
        'As soon as jerking stops, gently turn the person onto their side (recovery position) to keep the airway clear',
        'Stay with the person and speak calmly until they are fully awake and oriented'
      ],
      dont: [
        "Don't hold down, restrain, or sit on the person during shaking",
        "Don't put anything in their mouth (no spoon, cloth, wallet, leather shoe, or fingers)",
        "Don't make them smell onion, leather, or strong liquids",
        "Don't give water, food, or medicine until fully awake and alert"
      ]
    },
    {
      id: 16, category: 'injury', severity: 'standard', iconKey: 'bandage', icon: '🩹',
      title: 'Cut Related Injury (Minor to Moderate)',
      keywords: 'laceration scrape scratch wound cut bandage clean tetanus',
      do: [
        'Wash your hands and wear disposable gloves before touching the wound',
        'Apply firm direct pressure with clean gauze/cloth until bleeding stops',
        'Rinse minor wounds gently under clean running water for several minutes to remove dirt/debris',
        'Cover with a sterile non-stick dressing or clean adhesive bandage and change daily or if wet/dirty',
        'Seek medical care for deep/gaping cuts, dirty/rusty/machinery injuries (tetanus booster check), or signs of infection (redness, swelling, pus, fever)'
      ],
      dont: [
        "Don't touch an open wound with bare dirty hands",
        "Don't place fluffy raw cotton directly over an open wound (fibers stick inside)",
        "Don't pull out deeply stuck glass or metal fragments",
        "Don't ignore spreading redness, warmth, pus, or numbness beyond the cut"
      ]
    },
    {
      id: 17, category: 'critical', severity: 'critical', iconKey: 'heartPulse', icon: '❤️',
      title: 'CPR (Adult Cardiopulmonary Resuscitation)',
      keywords: 'cardiac arrest unconscious not breathing chest compressions hands only cpr',
      do: [
        'Check scene safety, tap shoulders firmly, and shout to check responsiveness; check for normal breathing (max 10 sec)',
        'Call 112 immediately and send someone to bring the nearest AED',
        'Place the heel of one hand on the center of the chest (lower half of breastbone), stack the other hand on top, elbows locked',
        'Push HARD (5–6 cm / 2 inches deep) and FAST (100–120 compressions per minute)',
        'Allow the chest to recoil fully between every push and keep pauses under 10 seconds',
        'If trained, give 2 rescue breaths after every 30 compressions (30:2); if untrained, continue non-stop hands-only CPR until AED/ambulance takes over'
      ],
      dont: [
        "Don't delay CPR to check for a pulse if you are unsure (gasping is NOT normal breathing)",
        "Don't lean on the chest between compressions (prevents heart refilling)",
        "Don't press too slowly, too shallowly, or over the ribs/stomach",
        "Don't stop compressions except when AED analyzes, delivers a shock, or the person clearly wakes/breathes normally"
      ]
    },
    {
      id: 18, category: 'critical', severity: 'critical', iconKey: 'aed', icon: '⚡',
      title: 'CPR with AED (Defibrillator)',
      keywords: 'defibrillator shock pads cardiac arrest automated external defibrillator',
      do: [
        'Keep doing CPR while another responder turns ON the AED and follows its voice/visual prompts immediately',
        'Bare the chest and wipe it dry (move away from puddles; shave excessive chest hair only if pads will not stick)',
        'Peel and place pads firmly exactly as shown in the diagrams (avoid placing directly over an implanted pacemaker)',
        'Loudly shout "EVERYBODY STAND CLEAR!" so nobody touches the patient during rhythm analysis and shock delivery',
        'Press the flashing SHOCK button when advised (fully automated models shock on their own)',
        'Immediately resume chest compressions right after the shock — do not pause to check a pulse'
      ],
      dont: [
        "Don't touch the patient while the AED is analyzing or shocking",
        "Don't delay starting CPR while waiting for the AED to arrive",
        "Don't place pads directly over medication patches (remove patch with gloved hand and wipe skin first)",
        "Don't turn off the AED or remove the pads even if the patient starts breathing — keep them attached for ambulance crew"
      ]
    },
    {
      id: 19, category: 'medical-env', severity: 'standard', iconKey: 'water', icon: '💧',
      title: 'Dehydration & Heat Exhaustion',
      keywords: 'ORS thirst cramps sweat weakness dizziness heat exhaustion water',
      do: [
        'Move the person immediately to a cool, shaded, or air-conditioned area and have them lie down/rest',
        'Loosen or remove excess clothing and cool skin with wet cloths, sponging, and fanning',
        'If fully conscious and alert, give small frequent sips of ORS (Oral Rehydration Solution) or cool salted water',
        'Monitor urine output, pulse, and alertness; rest until fully recovered',
        'Call 112 immediately if confusion, fainting, vomiting, or high body temperature develops (possible heat stroke)'
      ],
      dont: [
        "Don't force large gulps quickly (triggers nausea/vomiting)",
        "Don't give fluids if the person is confused, vomiting persistently, or unconscious",
        "Don't give alcohol, energy drinks, or caffeinated beverages",
        "Don't send the worker straight back into heavy heat the same day"
      ]
    },
    {
      id: 20, category: 'bite-poison', severity: 'urgent', iconKey: 'paw', icon: '🐕',
      title: 'Dog / Animal Bite (Rabies Prevention)',
      keywords: 'rabies dog cat monkey bite scratch ARV vaccine wash soap 15 minutes',
      do: [
        'Wash the wound IMMEDIATELY under clean running water and soap for at least 15 continuous minutes (most effective step against rabies)',
        'Apply an antiseptic such as povidone-iodine or 70% alcohol after thorough washing',
        'Control active bleeding gently with clean sterile gauze without closing the wound tightly',
        'Visit a hospital/clinic the SAME DAY for Anti-Rabies Vaccine (ARV), Rabies Immunoglobulin (RIG) if indicated, and Tetanus shot',
        'Report stray animal bites to local authorities and observe the animal safely from a distance if possible'
      ],
      dont: [
        "Don't ignore even minor scratches or licks on broken skin from dogs, cats, monkeys, or wild animals",
        "Don't apply chili powder, lime, turmeric, herbs, cow dung, or oil onto the wound",
        "Don't insist on tight stitching or bandaging (doctors normally keep bite wounds open)",
        "Don't delay vaccination waiting to see if the animal falls sick"
      ]
    },
    {
      id: 21, category: 'critical', severity: 'critical', iconKey: 'waves', icon: '🌊',
      title: 'Drowning / Near-Drowning',
      keywords: 'water rescue suffocation swim pool river CPR',
      do: [
        'Shout for help and call 112 immediately — remember "Reach, Throw, Row — Don\'t Go" unless trained in water rescue',
        'Once safely out of water, check responsiveness and breathing immediately',
        'If not breathing normally, start CPR immediately (if trained, give 5 initial rescue breaths followed by 30:2 cycles since drowning causes oxygen loss)',
        'Remove wet clothing if safe, dry the chest before using an AED, and cover with warm dry blankets',
        'Always arrange hospital evaluation even if the person seems fine (delayed lung complications can occur)'
      ],
      dont: [
        "Don't jump into deep/fast water to rescue someone unless trained and equipped",
        "Don't try to press on the stomach or hang the person upside down to drain water from lungs",
        "Don't delay CPR to remove water from the mouth/stomach",
        "Don't skip hospital checkup after coughing up water or losing consciousness"
      ]
    },
    {
      id: 22, category: 'injury', severity: 'urgent', iconKey: 'eye', icon: '👁️',
      title: 'Eye Injury / Chemical Splash',
      keywords: 'eye dust chemical splash welding arc foreign body vision',
      do: [
        'For chemical splashes, flush the eye IMMEDIATELY with clean running water or saline for 15–20 minutes, holding eyelids open',
        'Tilt the head so water runs from the INNER corner (near nose) outward — prevents flushing chemical into the other eye',
        'Gently remove contact lenses during chemical irrigation if they come out easily',
        'For a sharp/embedded object, DO NOT touch it — cover/shield the injured eye lightly (e.g., taped paper cup) and cover the other eye to reduce eye movement',
        'Seek urgent specialist eye care (ophthalmologist / emergency room) immediately'
      ],
      dont: [
        "Don't rub, squeeze, or press on the injured eye",
        "Don't try to remove an embedded object or metal speck firmly stuck in the eye",
        "Don't put herbal juices, milk, unprescribed drops, or neutralizing chemicals in the eye",
        "Don't delay medical attention for pain, blurred vision, or chemical exposure"
      ]
    },
    {
      id: 23, category: 'critical', severity: 'critical', iconKey: 'plugZap', icon: '⚡',
      title: 'Electric Shock / Electrocution',
      keywords: 'electricity current wire burn shock power line lockout',
      do: [
        'STOP and protect yourself — turn OFF the power switch/breaker immediately before touching the victim',
        'If high-voltage/downed power line is involved, stay far back (at least 10 meters) and call 112 + electricity board immediately',
        'For low-voltage sources that cannot be turned off, separate the victim using a completely DRY non-conductive item (dry wood, plastic, or rubber)',
        'Check responsiveness and breathing; start CPR and use an AED immediately if not breathing normally',
        'Cool any visible burns with cool running water for 20 minutes after power is off, and get hospital evaluation (risk of hidden heart rhythm & internal injuries)'
      ],
      dont: [
        "Don't touch the victim with bare hands while still connected to electricity",
        "Don't use wet wood, metal rods, or damp cloth to push wires away",
        "Don't walk near fallen high-voltage cables on wet ground",
        "Don't assume the victim is fine just because surface burns look small"
      ]
    },
    {
      id: 24, category: 'medical-env', severity: 'standard', iconKey: 'faint', icon: '😵',
      title: 'Fainting (Syncope)',
      keywords: 'passed out dizzy blackout collapse low bp',
      do: [
        'Catch or gently lower the person to the ground to prevent head injury',
        'Lay the person flat on their back and elevate their legs 20–30 cm (only if no injury is suspected)',
        'Loosen tight clothing around the neck/waist and ensure fresh cool air circulates',
        'Check breathing; if breathing normally, turn onto their side if they feel nauseated or drowsy',
        'Call 112 if the person does not wake within 1 minute, hit their head, has chest pain, is pregnant, diabetic, or is not breathing normally (start CPR)'
      ],
      dont: [
        "Don't splash water aggressively onto the face, slap, or shake the person",
        "Don't force the person to sit or stand up immediately after waking (may faint again)",
        "Don't give food or water while still groggy or lying flat",
        "Don't ignore repeated fainting episodes — medical evaluation is needed"
      ]
    },
    {
      id: 25, category: 'medical-env', severity: 'standard', iconKey: 'thermometer', icon: '🌡️',
      title: 'Fever',
      keywords: 'high temperature infection chills paracetamol sponging',
      do: [
        'Help the person rest in a cool, comfortably ventilated room dressed in light cotton clothes',
        'Offer plenty of clean water, ORS, soups, or oral fluids to prevent dehydration',
        'Use lukewarm/room-temperature water sponging on forehead, armpits, and neck for comfort if very uncomfortable',
        'Use appropriate doctor-prescribed fever medication (e.g., paracetamol at proper dose) only as permitted',
        'Seek urgent medical care for high fever (>103°F / 39.4°C), stiff neck, rash, breathlessness, confusion, seizures, or fever lasting >3 days'
      ],
      dont: [
        "Don't wrap the person tightly in heavy blankets when sweating/very hot",
        "Don't give aspirin to children or teenagers (risk of Reye syndrome) or suspected dengue patients",
        "Don't use ice-cold water baths or alcohol rubs",
        "Don't self-prescribe antibiotics without medical advice"
      ]
    },
    {
      id: 26, category: 'medical-env', severity: 'urgent', iconKey: 'snowflake', icon: '❄️',
      title: 'Frostbite (Cold Injury)',
      keywords: 'cold snow ice numb white skin toes fingers hypothermia',
      do: [
        'Move the person to a warm, sheltered area and remove wet/tight clothing and jewelry gently',
        'Protect the injured skin from further freezing and rewarm ONLY if there is no risk of refreezing',
        'Warm gently using body heat (e.g., fingers in armpit) or immerse in warm (NOT hot) water at 37–39°C for 15–30 minutes',
        'Cover loosely with clean, dry sterile gauze (place padding between affected fingers/toes)',
        'Seek urgent medical care and give warm non-alcoholic fluids if fully alert'
      ],
      dont: [
        "Don't rub, massage, or slap frostbitten skin (shatters frozen tissue cells)",
        "Don't use direct high heat (heaters, stoves, hot water bottles, open fires) — numb skin burns easily",
        "Don't break blisters that form during rewarming",
        "Don't allow walking on frostbitten feet unless unavoidable for rescue"
      ]
    },
    {
      id: 27, category: 'injury', severity: 'urgent', iconKey: 'headInjury', icon: '🤕',
      title: 'Head Injury / Concussion',
      keywords: 'bump concussion skull fall hit head vomiting sleep red flags',
      do: [
        'Call 112 immediately for loss of consciousness, severe headache, repeated vomiting, confusion, unequal pupils, seizure, slurred speech, or fluid/blood from ear/nose',
        'Keep the person still and support head and neck if trauma was severe (fall, crash, heavy blow)',
        'Apply a cloth-wrapped cold pack gently to bumps/swelling for 15–20 minutes',
        'If alert with a mild bump, allow quiet rest — check them regularly over the next 24 hours for warning signs',
        'Keep monitoring breathing and start CPR if unresponsive and not breathing normally'
      ],
      dont: [
        "Don't move the person roughly if a neck or spinal injury is possible",
        "Don't give painkillers (especially aspirin/NSAIDs) or alcohol before a doctor checks the injury",
        "Don't let the person return to work, sports, or driving the same day after concussion symptoms",
        "Don't ignore worsening drowsiness, irritability, or vomiting hours later (outdated myth: gentle rest/sleep is okay ONLY if monitored and easily woken)"
      ]
    },
    {
      id: 28, category: 'critical', severity: 'critical', iconKey: 'sun', icon: '☀️',
      title: 'Heat Stroke (Life-Threatening)',
      keywords: 'hyperthermia high heat sun stroke hot dry skin confusion collapse',
      do: [
        'Call 112 IMMEDIATELY — heat stroke (confusion, slurred speech, collapse, hot skin, temp ≥40°C / 104°F) can be fatal within minutes',
        'Move the person into shade or air conditioning and strip away excess/heavy outer clothing',
        'COOL RAPIDLY BEFORE AND WHILE WAITING FOR AMBULANCE: immerse in cool water if safe, or douse continuously with cool water and fan aggressively',
        'Place wrapped ice/cold packs on the neck, armpits, and groin',
        'Monitor breathing and mental status continuously; start CPR if unresponsive and not breathing normally'
      ],
      dont: [
        "Don't force oral fluids or water if the person is confused, vomiting, or unconscious (high choking risk)",
        "Don't give paracetamol/fever pills (they do NOT work for heat stroke)",
        "Don't wait for the ambulance to start cooling — start cooling immediately",
        "Don't leave the person alone at any time"
      ]
    },
    {
      id: 29, category: 'medical-env', severity: 'urgent', iconKey: 'glucose', icon: '🍬',
      title: 'Hypoglycemia (Low Blood Sugar)',
      keywords: 'diabetes sugar drop insulin sweating shaky glucose rule of 15',
      do: [
        'Check if the person is fully awake and able to swallow safely (signs: sweating, shaking, hunger, confusion, weakness)',
        'Follow the RULE OF 15: give 15–20 g fast-acting sugar (e.g., 3–4 tsp glucose powder/sugar in water, ½ cup fruit juice, or regular sugary soft drink)',
        'Wait 15 minutes and recheck symptoms/blood glucose; repeat 15 g sugar once if still low',
        'Once recovered, give a small snack with complex carbs (biscuits, bread, banana) to prevent another drop',
        'Call 112 immediately if drowsy, confused, seizing, or unconscious — place in recovery position and do NOT force liquids'
      ],
      dont: [
        "Don't give insulin to someone who may have low blood sugar",
        "Don't give food, juice, or sugar paste if the person is drowsy, slurring, or unconscious",
        "Don't give chocolate/oily sweets as first rescue (fat slows sugar absorption)",
        "Don't leave the person alone until fully stable"
      ]
    },
    {
      id: 30, category: 'bite-poison', severity: 'critical', iconKey: 'skull', icon: '☠️',
      title: 'Poisoning (Ingested / Swallowed)',
      keywords: 'poison pesticide swallow overdose toxin chemical drink',
      do: [
        'Check scene safety first and wear gloves if poison is on skin/clothing',
        'Call 112 / Poison Control / nearest emergency hospital IMMEDIATELY — note age, weight, substance, amount, and time',
        'Save the bottle, wrapper, plant sample, or SDS (Safety Data Sheet) to send with the patient',
        'If the person is unconscious but breathing normally, place them in the recovery position (on their side)',
        'Monitor breathing closely; start CPR immediately if not breathing normally (use a barrier mask if poison is on lips)'
      ],
      dont: [
        "Don't induce vomiting (acids, alkalis, and petroleum products burn the throat/lungs again)",
        "Don't give milk, salt water, lemon, ghee, or home remedies unless explicitly told by a doctor/Poison Control",
        "Don't wait for symptoms to appear before seeking emergency care",
        "Don't give activated charcoal unless advised by a physician"
      ]
    },
    {
      id: 31, category: 'bite-poison', severity: 'critical', iconKey: 'snake', icon: '🐍',
      title: 'Snake Bite',
      keywords: 'venom viper cobra krait anti snake venom ASV immobilize',
      do: [
        'Reassure the victim strongly and keep them COMPLETELY calm and still (movement speeds venom spread)',
        'Call 112 and arrange IMMEDIATE transport to the nearest hospital stocked with Anti-Snake Venom (ASV)',
        'Remove rings, watches, bangles, anklets, and tight clothing near the bite before swelling occurs',
        'Immobilize the bitten limb gently like a fracture using a soft splint/sling, keeping it at or slightly below heart level',
        'Note the exact time of the bite and gently mark the edge of swelling with a pen every 15–20 minutes',
        'Monitor breathing and swallowing (drooping eyelids, slurred speech, breathlessness); be ready to start CPR if breathing stops'
      ],
      dont: [
        "Don't apply a tight tourniquet, rope, or rubber band (causes gangrene and sudden venom surge when released)",
        "Don't cut, incise, burn, or apply electric shock to the bite",
        "Don't suck out venom with mouth or suction devices",
        "Don't apply ice, herbs, stones, cow dung, or traditional healers' delays; don't try to catch or kill the snake"
      ]
    },
    {
      id: 32, category: 'critical', severity: 'critical', iconKey: 'brain', icon: '🧠',
      title: 'Stroke (Brain Attack — BE-FAST)',
      keywords: 'paralysis face droop arm weakness speech FAST BEFAST clot bleed 112',
      do: [
        'Spot BE-FAST: Balance loss, Eyes blurred/double, Face drooping, Arm weakness, Speech slurred, Time to call 112!',
        'Call 112 IMMEDIATELY — clot-busting treatment is strictly time-critical',
        'Write down the exact "last known well" time when symptoms started (vital for hospital doctors)',
        'Keep the person comfortable, supported on their side or head slightly raised, and loosen tight clothing',
        'Monitor breathing and alertness continuously; start CPR if unresponsive and not breathing normally'
      ],
      dont: [
        "Don't give aspirin or any medication (could be catastrophic if stroke is caused by brain bleeding)",
        "Don't give food, water, or tea (swallowing muscles may be paralyzed — choking risk)",
        "Don't let the person drive or wait hoping symptoms will pass",
        "Don't leave the patient unattended"
      ]
    },
    {
      id: 33, category: 'bite-poison', severity: 'critical', iconKey: 'biohazard', icon: '☣️',
      title: 'Toxic Chemical Skin Contact',
      keywords: 'hazardous chemical solvent pesticide skin spill contamination SDS',
      do: [
        'Protect yourself with appropriate gloves/apron before assisting the exposed worker',
        'Move the victim away from the chemical source and brush off any DRY chemical powder first',
        'Remove all contaminated clothing, shoes, gloves, and jewelry carefully without smearing clean skin',
        'Flush affected skin thoroughly with copious clean running water for at least 20 minutes',
        'Call 112 / site medical officer immediately and bring the SDS (Safety Data Sheet) or container label'
      ],
      dont: [
        "Don't touch contaminated skin or clothing with bare hands",
        "Don't rub the skin or apply neutralizing chemicals, oils, or ointments",
        "Don't reuse contaminated clothing or shoes before professional decontamination",
        "Don't delay medical assessment even if redness appears mild at first"
      ]
    },
    {
      id: 34, category: 'bite-poison', severity: 'critical', iconKey: 'gas', icon: '🌫️',
      title: 'Toxic Gas Inhalation / Confined Space',
      keywords: 'gas leak chlorine ammonia H2S CO confined space smoke fumes',
      do: [
        'Raise alarm and call 112 / emergency rescue team immediately — do NOT enter a confined space or gas cloud without SCBA and training',
        'Only after trained rescue brings the victim to fresh air, loosen tight clothing and keep them seated/lying comfortably',
        'Monitor breathing, skin color, and alertness continuously; give oxygen if trained and available',
        'If unresponsive and not breathing normally, start CPR immediately (use pocket mask/barrier)',
        'Send ALL exposed workers for hospital observation (some gases like chlorine/phosgene cause delayed lung swelling) and share the SDS/gas name'
      ],
      dont: [
        "Don't run inside a tank, sewer, pit, or smoke-filled room to rescue a collapsed coworker without breathing apparatus (causes multiple fatalities)",
        "Don't give food or drinks while dizzy, coughing, or short of breath",
        "Don't allow lighters, switches, or sparks near flammable gas leaks",
        "Don't ignore mild cough, eye burning, or headache after chemical gas exposure"
      ]
    },
    {
      id: 35, category: 'injury', severity: 'urgent', iconKey: 'bone', icon: '🦴',
      title: 'Trauma to Joints / Bone (Fracture & Sprain)',
      keywords: 'broken bone fracture sprain dislocation swelling splint RICE',
      do: [
        'Keep the injured limb still and supported in the position found — immobilize the joint above and below for suspected fractures',
        'For sprains/strains, apply Rest, wrapped Ice pack (15–20 min at a time), gentle Compression, and Elevation (RICE)',
        'For an open fracture (bone visible), control surrounding bleeding gently and cover loosely with sterile moist gauze',
        'Remove rings/watches/tight boots near the injury BEFORE swelling worsens',
        'Check warmth, color, and feeling beyond the injury and arrange X-ray / medical transport (call 112 for major/open/hip/thigh fractures)'
      ],
      dont: [
        "Don't try to push bones back in, straighten a bent limb, or pop a dislocated joint back",
        "Don't apply heat, hot oil massage, or heavy pressure for the first 48 hours",
        "Don't place raw ice directly onto bare skin",
        "Don't force the person to stand or walk on a suspected leg/ankle fracture"
      ]
    },
    {
      id: 36, category: 'bite-poison', severity: 'standard', iconKey: 'bug', icon: '🐝',
      title: 'Insect Bite / Sting (Bee, Wasp, Scorpion)',
      keywords: 'bee wasp hornet scorpion ant sting swelling allergy',
      do: [
        'Move away from the swarm/insect area safely and remove any visible bee stinger promptly by scraping sideways with a fingernail or flat card',
        'Wash the area gently with soap and cool water',
        'Apply a cloth-wrapped cold compress for 10–15 minutes to reduce pain and swelling',
        'Keep the area slightly elevated and monitor closely for 30–60 minutes for severe allergy signs',
        'Call 112 immediately for throat/face swelling, wheezing, dizziness, widespread hives, or scorpion sting in children/severe pain'
      ],
      dont: [
        "Don't pinch or squeeze a bee stinger with tweezers (squeezes more venom into the skin)",
        "Don't scratch the sting site or break blisters",
        "Don't apply heat, mud, ink, cow dung, or unverified home pastes",
        "Don't ignore spreading swelling, shortness of breath, or faintness (see Anaphylaxis)"
      ]
    },
    {
      id: 37, category: 'medical-env', severity: 'standard', iconKey: 'dizzy', icon: '💫',
      title: 'Dizziness / Vertigo',
      keywords: 'spinning lightheaded balance loss faint work at height machinery',
      do: [
        'Stop work/driving/operating machinery IMMEDIATELY and sit or lie down on a safe flat surface',
        'Fix your gaze on a stationary object in front of you and take slow, steady breaths',
        'Sip cool water or ORS slowly if fully alert and not nauseated',
        'Ask a coworker to stay nearby and assist you when standing up slowly later',
        'Call 112 immediately if dizziness comes with slurred speech, facial droop, arm weakness, chest pain, fainting, severe headache, or hearing loss'
      ],
      dont: [
        "Don't stand up quickly, climb ladders, or walk near open edges/heights",
        "Don't drive vehicles or operate moving machinery while dizzy",
        "Don't ignore recurring vertigo episodes — get medical evaluation",
        "Don't shake or force the person to walk it off"
      ]
    },
    {
      id: 38, category: 'statutory', severity: 'standard', iconKey: 'scale', icon: '⚖️',
      title: 'OSHWC Code 2020 & Rule Regulations',
      keywords: 'law statutory first aid box ambulance room rules factory mines dock construction',
      do: [
        'Ensure first-aid boxes or cupboards are readily accessible during ALL working hours and stocked as prescribed',
        'Provide prescribed ratio of first-aid boxes (generally one box per 150 workers ordinarily employed — verify exact rule for your sector below)',
        'Keep every first-aid box under the charge of a designated, trained first aider whose name is displayed',
        'Provide an ambulance room and required medical staff where thresholds apply (e.g., 500+ workers, or sector-specific limits)',
        'Check sector-specific Central Rules, State Rules, Regulations, and Standards in the official PDFs and sub-portals below'
      ],
      dont: [
        "Don't keep the first-aid box locked or inaccessible during any shift",
        "Don't leave expired, depleted, or unlabelled items inside first-aid boxes",
        "Don't appoint untrained staff in charge of emergency first aid",
        "Don't rely solely on summaries — verify against finally notified Central and State Rules"
      ]
    }
  ]
};

// Sort alphabetically, keeping General Guidelines first and Statutory Provisions last
const generalGuide = firstAidData.en.find((item) => item.id === 1);
const statutoryProvision = firstAidData.en.find((item) => item.id === 38);
const middleProvisions = firstAidData.en
  .filter((item) => item.id !== 1 && item.id !== 38)
  .sort((a, b) => a.title.localeCompare(b.title));
firstAidData.en = [generalGuide, ...middleProvisions, statutoryProvision].filter(Boolean);

let activeCategory = 'all';

function dialEmergency() {
  if (confirm('Dial emergency number 112?')) {
    window.location.href = 'tel:112';
  }
}

function getFilteredItems() {
  const input = document.getElementById('searchInput');
  const term = (input ? input.value : '').trim().toLowerCase();

  return firstAidData.en.filter((item) => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    if (!matchesCat) return false;
    if (!term) return true;
    const haystack = [
      item.title,
      item.keywords || '',
      (item.do || []).join(' '),
      (item.dont || []).join(' ')
    ].join(' ').toLowerCase();
    return haystack.includes(term);
  });
}

function setCategory(cat, btnEl) {
  activeCategory = cat || 'all';
  document.querySelectorAll('.cat-chip').forEach((chip) => {
    chip.classList.toggle('active', chip === btnEl || chip.dataset.cat === activeCategory);
  });
  if (document.body.classList.contains('detail-view-active')) {
    goBack();
  }
  renderTiles();
}

function renderTiles() {
  const container = document.getElementById('tilesContainer');
  if (!container) return;
  container.innerHTML = '';

  const items = getFilteredItems();

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">${renderIconSVG('alertShield', 'empty-svg')}</div>
        <h3>No matching first aid topic found</h3>
        <p>Try another word (like <strong>burn</strong>, <strong>bleeding</strong>, <strong>snake</strong>, or <strong>CPR</strong>). In a life-threatening emergency, call <strong>112</strong> immediately.</p>
        <button type="button" class="empty-call-btn" onclick="dialEmergency()">Call Emergency 112</button>
      </div>
    `;
    return;
  }

  items.forEach((item, index) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `tile cat-${item.category} sev-${item.severity}`;
    tile.style.animationDelay = `${(index % 12) * 0.03}s`;
    tile.setAttribute('data-target-id', item.id);
    tile.onclick = () => showDetails(item.id);

    const sevBadge = item.severity === 'critical'
      ? '<span class="tile-badge badge-critical">Emergency</span>'
      : item.category === 'statutory'
        ? '<span class="tile-badge badge-statutory">Law</span>'
        : '';

    tile.innerHTML = `
      ${sevBadge}
      <div class="tile-icon-wrap cat-bg-${item.category}">
        ${renderIconSVG(item.iconKey, 'tile-svg')}
      </div>
      <h3>${item.title}</h3>
      <span class="tile-cat-label">${(CATEGORY_META[item.category] || {}).badge || ''}</span>
    `;
    container.appendChild(tile);
  });
}

function showDetails(id) {
  if (typeof window.stopVoiceOver === 'function') {
    window.stopVoiceOver();
  }
  document.body.classList.add('detail-view-active');
  window.scrollTo({ top: 0, behavior: 'smooth' });

  const container = document.getElementById('cardsContainer');
  container.innerHTML = '';
  const item = firstAidData.en.find((d) => d.id === id);
  if (!item) return;

  const card = document.createElement('div');
  card.className = `card cat-${item.category} sev-${item.severity}`;

  const sevTag = item.severity === 'critical'
    ? '<span class="card-pill pill-critical">CRITICAL EMERGENCY</span>'
    : item.severity === 'urgent'
      ? '<span class="card-pill pill-urgent">URGENT CARE</span>'
      : item.category === 'statutory'
        ? '<span class="card-pill pill-statutory">STATUTORY COMPLIANCE</span>'
        : '<span class="card-pill pill-standard">FIRST AID GUIDE</span>';

  const emergencyAlert = item.severity === 'critical'
    ? `<div class="critical-callout" role="alert">
         <span class="callout-icon">🚨</span>
         <span><strong>Call 112 immediately</strong> if the person is unconscious, not breathing normally, severely bleeding, or getting worse.</span>
         <button type="button" class="callout-call-btn" onclick="dialEmergency()">Call 112</button>
       </div>`
    : '';

  const voiceBarHTML = typeof window.buildVoiceBarHTML === 'function'
    ? window.buildVoiceBarHTML(id)
    : '';

  let contentHTML = '';
  if (id === 38) {
    contentHTML = `
      <div class="statutory-mandatory">
        <h3>Follow the Statutory Provisions mandatorily.</h3>
      </div>
      <div class="do-dont-grid">
        <div class="do-section">
          <h3><span class="sec-badge badge-do">✓</span> Key Requirements (Do)</h3>
          <ul>${item.do.map((point) => `<li>${point}</li>`).join('')}</ul>
        </div>
        <div class="dont-section">
          <h3 class="dont"><span class="sec-badge badge-dont">✕</span> Violations to Avoid (Don't)</h3>
          <ul class="dont">${item.dont.map((point) => `<li>${point}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  } else {
    contentHTML = `
      <div class="do-dont-grid">
        <div class="do-section">
          <h3><span class="sec-badge badge-do">✓</span> Do (Recommended Actions)</h3>
          <ol class="step-list">${item.do.map((point) => `<li>${point}</li>`).join('')}</ol>
        </div>
        <div class="dont-section">
          <h3 class="dont"><span class="sec-badge badge-dont">✕</span> Don't (Avoid These)</h3>
          <ul class="dont">${item.dont.map((point) => `<li>${point}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  }

  card.innerHTML = `
    <div class="card-header-block">
      <div class="card-icon-wrap cat-bg-${item.category}">
        ${renderIconSVG(item.iconKey, 'card-svg')}
      </div>
      <div class="card-title-meta">
        ${sevTag}
        <h2>${item.title}</h2>
      </div>
    </div>
    ${emergencyAlert}
    ${voiceBarHTML}
    ${contentHTML}
  `;

  if (id === 38) {
    const subProvisions = [
      { name: 'OSHWC CODE 2020', icon: '📜', folder: 'OSHWC_CODE_2020.pdf' },
      { name: 'OSHWC (Central) Rules, 2026', icon: '⚖️', folder: 'CENTRAL_RULES_2026.pdf' },
      { name: 'Factory', icon: '🏭', folder: 'Factory/index.html' },
      { name: 'Mines', icon: '⛏️', folder: 'Mines/index.html' },
      { name: 'Dock Works', icon: '⚓', folder: 'Dock Works/index.html' },
      { name: 'Plantation Works', icon: '🌱', folder: 'Plantation Works/index.html' },
      { name: 'Building & Constructions', icon: '🏗️', folder: 'Building and Other Constructions/index.html' },
      { name: 'Beedi & Cigar Works', icon: '🚭', folder: 'Beedi and Cigar Works/index.html' },
      { name: 'Motor Transport', icon: '🚚', folder: 'Motor Transport/index.html' },
      { name: 'Others', icon: '📂', folder: 'Others/index.html' }
    ];

    const subTilesHTML = subProvisions.map((prov) =>
      `<a href="${prov.folder}" target="_blank" rel="noopener" class="sub-tile"><i>${prov.icon}</i><span>${prov.name}</span></a>`
    ).join('');

    card.innerHTML += `<div class="statutory-sub-tiles">${subTilesHTML}</div>`;
  }

  card.innerHTML += `
    <button type="button" class="back-button back-button-bottom" onclick="goBack()">
      ← Back to All Topics
    </button>
  `;

  container.appendChild(card);

  if (typeof window.onFirstAidCardRendered === 'function') {
    window.onFirstAidCardRendered(card, id);
  }
}

function goBack() {
  if (typeof window.stopVoiceOver === 'function') {
    window.stopVoiceOver();
  }
  document.body.classList.remove('detail-view-active');
}

function searchCards() {
  if (document.body.classList.contains('detail-view-active')) {
    const val = (document.getElementById('searchInput').value || '').trim();
    if (val.length > 0) {
      goBack();
    }
  }
  renderTiles();
}

function renderFooter() {
  const footer = document.getElementById('footerSection');
  footer.innerHTML = `
    <div class="important-info">
      <h3>Important Information & Disclaimer</h3>
      <p>• The information provided in this guide is for general educational use and workplace preparedness, and does not cover every possible clinical situation.</p>
      <p>• It is <strong>not a substitute</strong> for professional medical care. Always call <strong>112</strong> or consult a qualified physician in an emergency.</p>
      <p>• Evidence-based guidance is aligned with MoHFW India / ICMR Standard Treatment Workflows, Indian Red Cross Society, St. John Ambulance, and ILCOR/AHA consensus recommendations.</p>
      <p>• Users are cautioned not to prescribe or administer medications (including OTC medicines) except where permitted by law and medical protocol.</p>
      <p><strong>• Multilingual text translations are powered by Bhashini (Government of India), and pre-generated voice-over drafts should be verified against the original English text. Report any translation or clinical discrepancy to the developer immediately.</strong></p>
      <p>• Contact: <a href="mailto:arka.doctor@gmail.com" style="color: inherit; text-decoration: underline;">arka.doctor@gmail.com</a>.</p>
      <p>• <strong>During any medical emergency, if unsure what to do — keep the scene safe, call 112, and get the patient to a hospital at the earliest.</strong></p>
    </div>
    <div class="install-section">
      <h3>How To Install App (PWA)</h3>
      <p><strong>Desktop (Chrome/Edge):</strong> Click the install icon (⊕) in the address bar.</p>
      <p><strong>Android:</strong> Tap menu (⋮) → Select "Install app" or "Add to Home Screen".</p>
      <p><strong>iOS (Safari):</strong> Tap Share → Select "Add to Home Screen".</p>
    </div>
    <div class="references">
      <h3>References</h3>
      <ol>
        <li>Ministry of Health and Family Welfare, Government of India. <a href="https://www.nhsrcindia.org/sites/default/files/2022-02/Emergency%20Care%20Training%20Manual%20for%20CHO%20at%20AB-HWC.pdf" target="_blank" rel="noopener"><em>Training Manual on Management of Common Emergencies, Burns and Trauma for Community Health Officer</em></a>.</li>
        <li>Standard Treatment Workflows (STWs), Department of Health Research, ICMR, MoHFW, Govt. of India — <a href="https://www.icmr.gov.in/standard-treatment-workflows-stws" target="_blank" rel="noopener">icmr.gov.in/standard-treatment-workflows-stws</a>.</li>
        <li>MoHFW India. <em>National Snakebite Management Protocol & National Rabies Control Programme Guidelines</em>.</li>
        <li>St. John Ambulance. <em>First Aid Manual</em>. London, UK.</li>
        <li>Indian Red Cross Society. <em>First Aid Manual</em>. New Delhi.</li>
        <li>AHA / American Red Cross / ILCOR. <em>First Aid, CPR, and AED Consensus Guidelines</em>.</li>
        <li>Bhashini. <em>National Language Translation Mission</em>, MeitY, Government of India.</li>
      </ol>
    </div>
    <div class="developer">
      <p>Developer: <strong>Dr. Arkaprabha Sau, MBBS, MD (Gold Medalist), PhD (Computer Science &amp; Engineering), DPH, Diploma Geriatric Medicine, Certificate in Diabetes Management</strong></p>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  renderTiles();
  renderFooter();
});

const searchInputEl = document.getElementById('searchInput');
if (searchInputEl) {
  searchInputEl.addEventListener('search', () => renderTiles());
}
