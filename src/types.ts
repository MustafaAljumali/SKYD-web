export type Lang = "en" | "ar";

export interface TechStackItem {
  name: string;
  category: string;
  desc: string;
}

export interface SpecItem {
  label: string;
  value: string;
}

export interface CardItem {
  title: string;
  desc: string;
  stat?: string;
  icon?: string;
  badge?: string;
  tags?: string[];
}

export interface TranslationDictionary {
  navbar: {
    logo: string;
    sub: string;
    toggle: string;
    presentationMode: string;
    sections: {
      hero: string;
      problem: string;
      solution: string;
      protocol: string;
      hardware: string;
      ai: string;
      dashboard: string;
      impact: string;
      future: string;
    }
  };
  hero: {
    badgeNew: string;
    badgeText: string;
    title: string;
    sub: string;
    desc: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stat1Val: string;
    stat1Label: string;
    stat2Val: string;
    stat2Label: string;
    partnerTitle: string;
  };
  problem: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  solution: {
    title: string;
    subtitle: string;
    tagline: string;
    cards: CardItem[];
  };
  protocol: {
    title: string;
    subtitle: string;
    edgeTitle: string;
    edgeDesc: string;
    steps: {
      time: string;
      title: string;
      desc: string;
    }[];
  };
  hardware: {
    title: string;
    drone: {
      title: string;
      slug: string;
      desc: string;
      specs: SpecItem[];
      explodedTitle: string;
      parts: {
        id: string;
        name: string;
        desc: string;
      }[];
    };
    sensors: {
      title: string;
      slug: string;
      desc: string;
      vseHeading: string;
      vseDesc: string;
      explodedTitle: string;
      specs: SpecItem[];
      parts: {
        id: string;
        name: string;
        desc: string;
      }[];
    };
    satellite: {
      title: string;
      slug: string;
      desc: string;
      specs: SpecItem[];
    };
  };
  techStack: {
    title: string;
    frontend: string;
    backend: string;
    ai: string;
    items: TechStackItem[];
  };
  aiEngine: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  environmental: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  carbon: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  cropQuality: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  security: {
    title: string;
    subtitle: string;
    cards: CardItem[];
  };
  fireResponse: {
    title: string;
    subtitle: string;
    steps: {
      title: string;
      desc: string;
    }[];
  };
  dashboard: {
    title: string;
    subtitle: string;
    tabs: {
      map: string;
      telemetry: string;
      irrigation: string;
      alerts: string;
      advisor: string;
    };
    map: {
      title: string;
      interactiveDesc: string;
      btnLaunch: string;
      btnSimulate: string;
      status: string;
      altitude: string;
      speed: string;
      battery: string;
    };
    advisor: {
      title: string;
      placeholder: string;
      disclaimer: string;
      welcome: string;
      send: string;
    };
  };
  impact: {
    title: string;
    subtitle: string;
    stats: {
      val: string;
      label: string;
      desc: string;
    }[];
    markets: {
      title: string;
      iraqName: string;
      iraqVal: string;
      menaName: string;
      menaVal: string;
      globalName: string;
      globalVal: string;
    };
  };
  future: {
    title: string;
    roadmap: {
      title: string;
      desc: string;
    }[];
    finalLabel: string;
    finalQuote: string;
  };
}

export const EXCLUDED_GCP_NOTICE = "Deployed on Render.com | Docker Containerized | HTTPS + WSS | Scalable to 10,000+ farms";

export const translations: Record<Lang, TranslationDictionary> = {
  en: {
    navbar: {
      logo: "SKYD",
      sub: "Precision Intelligence",
      toggle: "العربية",
      presentationMode: "Ministerial Pitch Mode",
      sections: {
        hero: "Home",
        problem: "Challenges",
        solution: "Ecosystem",
        protocol: "Vaccine Protocol",
        hardware: "Hardware Specifications",
        ai: "AI & Decision",
        dashboard: "Live Command",
        impact: "Socio-Environmental Progress",
        future: "Conclusion"
      }
    },
    hero: {
      badgeNew: "NEW PROPOSAL",
      badgeText: "Maiden Smart Precision Drone & Sensor Deployment in Iraq 2026",
      title: "SKYD SYSTEM",
      sub: "Smart Field Precision Intelligence Platform",
      desc: "An end-to-end, multi-tier precision agricultural matrix custom engineered for Mesopotamian environments. Bridging earth telemetry, autonomous UAV surveillance, ESA Sentinel-2 spectrals, and server-side Edge AI context to combat high salinity, soil moisture decay, and radical desert heatwaves.",
      ctaPrimary: "Explore Command Center",
      ctaSecondary: "Watch Drone Assembly",
      stat1Val: "48 hours",
      stat1Label: "Predictive Proactive Isolation",
      stat2Val: "80% Reduction",
      stat2Label: "Spot Spraying Chemical Footprint",
      partnerTitle: "CO-POWERING FARMING MODERNIZATION WITH MENA ACADEMICS"
    },
    problem: {
      title: "CRITICAL AGRICULTURAL THREATS",
      subtitle: "The severe climate and structural hurdles facing Iraqi and Regional food sovereignty",
      cards: [
        {
          title: "Water Scarcity & Evaporative Waste",
          desc: "Over 70% of crop water evaporates uselessly under traditional field flooding (flood irrigation) with zero localized moisture tracking.",
          stat: "70% Waste"
        },
        {
          title: "Radical Temperature Extremes",
          desc: "Desert temperatures frequently transcend 50°C. Proactively hydrating crops in advance is the singular defense mechanism; reactive watering after heat exposure is futile.",
          stat: "50°C + Stress"
        },
        {
          title: "Mesopotamian Soil Salinity",
          desc: "Uncalculated, over-prolonged irrigation causes heavy soil salinization, choking roots and rendering highly fertile fields biologically sterile.",
          stat: "High Salinity"
        },
        {
          title: "Aggressive Crop Epidemics",
          desc: "Agricultural pathogens, fungal rusts, and locust vectors expand aggressively under unpredictable humidity waves, causing devastating 40% losses without early detection.",
          stat: "40% Crop Loss"
        }
      ]
    },
    solution: {
      title: "THE SKYD SYSTEM ECOSYSTEM",
      subtitle: "A synchronized, multi-tier intelligence grid communicating continuously in real-time",
      tagline: "Synchronized collaboration executing machine-to-machine decisions with zero manual coordination",
      cards: [
        {
          title: "\"The Eye\" – Tactical Drone",
          desc: "Autonomous, high-frequency hovering camera array providing RGB & high-contrast thermal mapping. Integrates precise localized spraying."
        },
        {
          title: "\"The Touch\" – Ground Sensor",
          desc: "Rugged LoRaWAN nodes measuring dual-depth soil moisture, NPK chemical variations, and electrical conductivity (EC in ds/m)."
        },
        {
          title: "\"Sentinel-2\" – Satellite",
          desc: "Copernicus spectrals delivering 10m/pixel resolution NDVI/EVI/NDWI indexes. Refreshed automatically every 5 days."
        },
        {
          title: "\"The Brain\" – Server AI",
          desc: "FastAPI intelligence running YOLOv8 crop spot diagnostic matrices, Gemini agricultural reasoning, and Edge Irrigation scripts."
        }
      ]
    },
    protocol: {
      title: "AGRICULTURAL VACCINE PROTOCOL",
      subtitle: "The core innovation: Proactive predictive stress defense vs. reactive damage limitation",
      edgeTitle: "The Competitive Protocol Edge",
      edgeDesc: "While traditional setups monitor crop decay *after* a thermal heatwave commences, SKYD leverages predictive micro-meteorology to activate a preventative cellular buffer 48 hours in advance, ensuring stomatal turgor is locked.",
      steps: [
        {
          time: "T-48 Hours Before Peak Heat",
          title: "Predictive Atmospheric Detection",
          desc: "FastAPI server ingests local station feeds and weather models, identifying high vapor-pressure deficit (VPD) and 48°C+ heatwaves."
        },
        {
          time: "T-24 Hours Configuration",
          title: "Cellular Vaccine Protocol: Buffer Mode",
          desc: "LoRa irrigation relays automatically engage. Soil matrix is saturated to targeted 78% moisture, paired with autonomous soil Potassium (K⁺) enrichment via precision ground nozzles to lock guard-cell hydration."
        },
        {
          time: "During Extreme Heat Wave",
          title: "Stress Phase Neutralization",
          desc: "Crops withstand the thermal spike in a fully hydrated, stress-resilient state. Leaves stay functional, preserving photosynthesis."
        },
        {
          time: "Post Wave Outcome",
          title: "60% Yield Preservation",
          desc: "Relative cell health survives intact. Field losses drop up to 60% compared to non-protocol control plots, requiring no human intervention."
        }
      ]
    },
    hardware: {
      title: "HARDWARE ECOSYSTEM SPECIFICATIONS",
      drone: {
        title: "The SKYD Tactical UAV",
        slug: "The Eye",
        desc: "An custom professional-grade quadcopter platform designed for durable high-wind operations in sandy soils. Operates on secure MAVLink telemetry protocol with integrated modular chemical nozzles.",
        specs: [
          { label: "Telemetry Protocol", value: "MAVLink over Secure Radio" },
          { label: "Geofencing", value: "Onboard Auto-Geofence" },
          { label: "Imaging Standard", value: "Smart Camera (Not Thermal)" },
          { label: "Spraying System", value: "8L Capacity" },
          { label: "Charging Module", value: "Self-Magnetic Station Charging" }
        ],
        explodedTitle: "Exploded View & Components (SKYD UAV Frame)",
        parts: [
          { id: "motor", name: "High-Torque Brushless Motors", desc: "4x custom-wound heavy-duty brushless motors with green-threaded coils and composite carbon blades." },
          { id: "esc", name: "Dynamic Electronic Speed Controllers", desc: "Monitors stator position dynamically to prevent sand-choking or thermal shutdown." },
          { id: "fc", name: "SKYD FLIGHT Flight Controller", desc: "Core IMU unit featuring triple-redundant gyroscopes with autonomous MAVLink navigation logs." },
          { id: "gps", name: "High-Precision GPS/GNSS Module", desc: "Sub-centimeter RTK navigation for precise spot-spraying target lock." },
          { id: "payload", name: "Precision Spraying Payload", desc: "Ultrasonic liquid-dispensing valves with instant flow-rate controller." },
          { id: "remote", name: "Long-Range Telemetry Controller", desc: "Master radio receiver transmitting telemetry logs to the main terminal." }
        ]
      },
      sensors: {
        title: "The SKYD Ground Station Node",
        slug: "The Touch",
        desc: "A custom heavy-duty micro-meteorological station with dual soil diagnostic probes. Built around the ultra-efficient ESP32 architecture.",
        vseHeading: "The Virtual Sensor Engine (VSE)",
        vseDesc: "Because placing hundreds of physical sensors across a 50-hectare field is cost-prohibitive, we developed the Virtual Sensor Engine (VSE). Utilizing the Inverse Distance Weighting (IDW) spatial interpolation algorithm, SKYD calculates the exact NPK and moisture index for any un-instrumented grid spot, reducing capital costs by 75%.",
        explodedTitle: "Exploded View & Components (ESP32 Nano-Banana)",
        specs: [
          { label: "Architecture", value: "ESP32 Core Microcontroller" },
          { label: "Wireless Uplink", value: "LoRa / MQTT Terminal Protocol" },
          { label: "Soil Sensors", value: "NPK Chemical Probe & EC Salinity Meter" },
          { label: "Safety Auxiliary", value: "Infrared Fire Detector (Auto-Phone / Push Alert)" },
          { label: "Chassis", value: "IP68 Weather-sealed Glass Fiber Cover" },
          { label: "Power Source", value: "18650 3.7V Li-Ion Battery + Solar Node" }
        ],
        parts: [
          { id: "casing", name: "IP68 Transparent Glass Case", desc: "Weather-proof casing designed to withstand desert dust, high moisture, and agricultural spray." },
          { id: "mainpcb", name: "SKYD NODE-01 Mainboard", desc: "Custom industrial ESP32 PCB with integrated LoRa telemetry transceivers." },
          { id: "moisture", name: "Soil Moisture Spade V1.2", desc: "High-contrast capacitive moisture sensor that resists soil chemical corrosion." },
          { id: "ecsoil", name: "Soil EC (Salinity) Sensor", desc: "Stainless steel multi-prong probe measuring electrical conductivity in real-time." },
          { id: "fire", name: "Infrared Optical Fire Sensor", desc: "Integrated infrared flame diagnostic scanner that monitors heat/flame levels and triggers immediate farmer calls with precise coordinates." },
          { id: "battery", name: "18650 Lithium Battery", desc: "High-temp resistant 3.7V 3000mAh durable cell powered by micro-solar regulator." },
          { id: "indicators", name: "LED & Buzzer Indicators", desc: "Provides on-field audio and visual feedback for sensor diagnostic status." }
        ]
      },
      satellite: {
        title: "ESA Sentinel-2 Spectral Uplink",
        slug: "The Sentinel",
        desc: "Automated, server-side Copernicus spectrals tracking macroscopic vegetative data and hydrology maps across the Tigris & Euphrates river basins.",
        specs: [
          { label: "Pixel Yield Resolution", value: "10 meters per pixel" },
          { label: "Data Refresh Frequency", value: "Every 5 days automatically" },
          { label: "Indices Tracked", value: "NDVI, EVI, NDWI, NDRE" },
          { label: "API Procurement Source", value: "European Space Agency (ESA) Copernicus" },
          { label: "Regional Coverage", value: "Iraq & MENA Agricultural Basins" }
        ]
      }
    },
    techStack: {
      title: "MINISTERIAL TECH STACK INTEGRATION",
      frontend: "Frontend Presentation Layout",
      backend: "Core Server-Side Operations",
      ai: "Models & Spatial Interpolation",
      items: [
        { name: "React 19 & TypeScript", category: "frontend", desc: "Fully typed, highly interactive control panels." },
        { name: "Tailwind CSS v4 & Motion", category: "frontend", desc: "Fluid glassmorphism interfaces and clean animations." },
        { name: "FastAPI & Python 3.12", category: "backend", desc: "High-performance API handling sensor payload decoding." },
        { name: "PostgreSQL & SQLAlchemy", category: "backend", desc: "Relational storage of coordinate boundaries & MAC metadata." },
        { name: "LoRaWAN & WebSockets", category: "backend", desc: "Sub-second live streaming of field telemetry logs." },
        { name: "YOLOv8 Disease Model", category: "ai", desc: "Convolutional neural network detecting pathogen clusters via pixel classification." },
        { name: "Gemini 3.5 Flash", category: "ai", desc: "Server-side reasoning delivering expert localized agricultural advice." },
        { name: "VSE Engine (IDW Spatial)", category: "ai", desc: "Algorithmic generation of non-physical sensor grids." }
      ]
    },
    aiEngine: {
      title: "AI DECISION ENGINE ARCHITECTURE",
      subtitle: "The cognitive hub: mapping raw data into immediate physical field maneuvers",
      cards: [
        {
          title: "YOLOv8 Pathogen Classification",
          desc: "Real-time edge computation classifying foliar rusts, mildew, and locust nests with 94.2% diagnostic precision.",
          badge: "Drone Core Feed Linked"
        },
        {
          title: "Virtual Sensing Engine (VSE)",
          desc: "Extrapolates soil moisture and chemical soil metrics using mathematical IDW, rendering highly dense maps.",
          badge: "Sensor Network Fueled"
        },
        {
          title: "Gemini AI Agricultural Advisory",
          desc: "Expert LLM reasoning contextualizing satellite crop indices with historical water charts, generating custom advice in Arabic/English.",
          badge: "Full-Stack Server Proxy"
        },
        {
          title: "Autonomous Edge Irrigation Scheduler",
          desc: "An advanced decider script dynamically assessing Vapor Pressure Deficit (VPD), upcoming storm data, and salinity thresholds to command relays.",
          badge: "Rule-Based Closed Loop"
        }
      ]
    },
    environmental: {
      title: "ENVIRONMENTAL IMPACT & RESOURCE DEFENSE",
      subtitle: "Preserving ancient soil and rare fresh water across arid climates",
      cards: [
        {
          title: "Zero Chemical Footprint",
          desc: "Replacing broad blanket canopy spraying with pinpoint automated spot spraying through drone YOLOv8 coordinates, slashing synthetic pesticide load by up to 80%."
        },
        {
          title: "Arid Soil Reclamation",
          desc: "Precise ESP32 capillary calculations prevent water-logging (Tadagh-dhug) and subsequent salt crystallizations, keeping Mesopotamian silt fertile."
        },
        {
          title: "Biodiversity Preservation",
          desc: "Drastic reduction in chemical overspray ensures friendly insects, water tables, and fragile native wild bees survive."
        }
      ]
    },
    carbon: {
      title: "CARBON OFFSETS & THE GREEN REGIONAL ECONOMY",
      subtitle: "Transforming smart sustainable precision tech into reusable capital metrics",
      cards: [
        {
          title: "UAV Decarbonization",
          desc: "Transitioning heavy, diesel-burning traditional tractors to clean, electric hover UAVs driven by smart automation blocks, greatly lowering emissions."
        },
        {
          title: "Soil Carbon Trapping",
          desc: "Properly distributed micro-irrigation promotes massive root expansions, absorbing atmospheric carbon compounds deep into clay layers."
        },
        {
          title: "Monetizing Certified Carbon Credits",
          desc: "The SKYD database logs physical proof of diminished emissions and water retention, paving paths for farmers to sell certified Carbon Credits to global industries."
        }
      ]
    },
    cropQuality: {
      title: "MAXIMIZED YIELD & NUTRIMENT VALUE",
      subtitle: "Pioneering premium commercial grade outputs for internal markets",
      cards: [
        {
          title: "Brix Sugar and Nutrients",
          desc: "Traditional over-flooding dilutes nutrients and forces them past root reach. Consistent capillary sensors secure optimal mineral retention."
        },
        {
          title: "Zero Moisture-Induced Fruit Cracking",
          desc: "In Iraq, wild humidity-swing stress causes severe exterior cracking in tomatoes and pomegranates. SKYD eliminates moisture swing dynamically."
        },
        {
          title: "Chemical-Free Global Export Standards",
          desc: "Our precise spot chemical application results in clean, premium organic outputs matching stringent Global G.A.P export credentials."
        }
      ]
    },
    security: {
      title: "CYBERSEC & ECONOMIC FEASIBILITY MATRICES",
      subtitle: "Ministerial confidence: bulletproof hardware cost scaling and system encryption",
      cards: [
        {
          title: "Multi-Tenant Data Security",
          desc: "Isolates private subscriber field charts utilizing secure hardware MAC address handshakes locked with database encryption schemas."
        },
        {
          title: "Fast Local Economic Feasibility",
          desc: "By relying on highly optimized, off-the-shelf ESP32 core modules, capital input costs are miniature, resulting in complete ROI in a singular harvest."
        },
        {
          title: "Future Autonomous Tractor Routing",
          desc: "Roadmapped layout to convert drone NDVI maps directly into autonomous field routes for modern automated farm equipment."
        }
      ]
    },
    fireResponse: {
      title: "SMART ESCALATION FIRE CYCLES",
      subtitle: "Rapid decentralized disaster interception utilizing drone-mesh and LoRa networks",
      steps: [
        {
          title: "Decentralized On-Device Detection",
          desc: "Integrated high-speed smoke (MQ-2) and temperature probes compute a local 'Rate of Rise' delta algorithm on the ESP32 chip."
        },
        {
          title: "Sub-Second LoRa Radio Beacon",
          desc: "Immediately relays an encrypted emergency packet containing unique MAC ID, GPS coordinates, and smoke counts over open sub-GHz frequencies."
        },
        {
          title: "Autonomous Drone Data Muling",
          desc: "The active patrolling UAV picks up the emergency beacon mid-flight, acting as an instant mobile LoRa Gateway to bypass land barriers."
        },
        {
          title: "Immediate Cloud Mitigation Dispatch",
          desc: "FastAPI server maps the GIS coordinates, triggering instant high-priority emergency alerts via WhatsApp and text to farm administrators."
        }
      ]
    },
    dashboard: {
      title: "SMART AGRICULTURAL COMMAND CENTER",
      subtitle: "Live telemetry and predictive closed-loop field automation terminal",
      tabs: {
        map: "Geo-Spatial Mapping",
        telemetry: "Live Telemetry Feed",
        irrigation: "Closed-Loop Irrigation",
        alerts: "Disaster / Fire Desk",
        advisor: "Gemini Agricultural Advisor"
      },
      map: {
        title: "Tariq Field Live Map Overlay - Iraq",
        interactiveDesc: "Simulated Leaflet interactive spatial grid showing crop health NDVI overlay, coordinate telemetry clusters, and automated UAV patrol paths.",
        btnLaunch: "Deploy Surveillance UAV",
        btnSimulate: "Trigger Sensor Pulse",
        status: "UAV STATUS",
        altitude: "ALTITUDE",
        speed: "SPEED",
        battery: "BATTERY"
      },
      advisor: {
        title: "SKYD AI Advisor Lab",
        placeholder: "Ask SKYD about crop rotation, salinity treatment, or the heat vaccine protocol...",
        disclaimer: "Powered by Gemini AI (server-side proxy). Outputs verified with regional academic agricultural guidelines.",
        welcome: "Assalamu alaykum. I am the SKYD Smart Field Advisor. You can ask me any technical questions about managing soil salinity, optimizing precise water allocations, or preventing heat stress across your crops.",
        send: "Transmit Query"
      }
    },
    impact: {
      title: "EXPECTED PLATFORM ECO-IMPACT",
      subtitle: "Verified mathematical projections for SKYD implementation across domestic territory",
      stats: [
        { val: "70%", label: "Water Conservation Yield", desc: "Diminishing irrigation overflow waste via reactive soil feedback loop." },
        { val: "60%", label: "Thermal Stress Loss Drop", desc: "Through preventative 48-hour potassium & water buffer pre-charge." },
        { val: "40%", label: "Crop Revenue Expansion", desc: "Early YOLOv8 fungal rust interception saving harvest density." },
        { val: "94.2%", label: "Pixel Image Diagnostic Accuracy", desc: "Machine-learning pathogen mapping compared to human manual checks." }
      ],
      markets: {
        title: "EXPONENTIAL REGIONAL TARGETS",
        iraqName: "Iraq Arable Fields",
        iraqVal: "8 Million Hectares",
        menaName: "MENA Arable Basin",
        menaVal: "200+ Million Hectares",
        globalName: "Precision Ag Value 2026",
        globalVal: "$14.4 Billion USD"
      }
    },
    future: {
      title: "SKYD MASTER SYSTEM DESIGN",
      roadmap: [
        { title: "Detailed Roadmap for Future Expansion", desc: "Deploying smart hardware and sensing nodes across all major Iraqi agricultural zones." },
        { title: "Autonomous UAV Solar Docks", desc: "Water-proof landing docks for complete autonomous charge and continuous surveillance." },
        { title: "Relational Heavy Machinery Sync", desc: "Relaying real-time NDVI maps straight to modern autonomous seed drills and harvesters." }
      ],
      finalLabel: "BY DELTA WOLF",
      finalQuote: "SKYD is Not Just Software. It's Iraq's Precision Farming Future."
    }
  },
  ar: {
    navbar: {
      logo: "SKYD",
      sub: "ذكاء الحقول الرقمي",
      toggle: "English",
      presentationMode: "وضع العرض التقديمي الوزاري",
      sections: {
        hero: "الرئيسية",
        problem: "التحديات البيئية",
        solution: "النظام المتكامل",
        protocol: "بروتوكول اللقاح",
        hardware: "مواصفات العتاد",
        ai: "الذكاء الاصطناعي",
        dashboard: "منصة التحكم",
        impact: "الأثر والبيئة",
        future: "الرؤية المستقبلية"
      }
    },
    hero: {
      badgeNew: "مقترح وزاري جديد",
      badgeText: "أول مشروع طائرات درون زراعية وحساسات ذكية متكامل في العراق لعام 2026",
      title: "نظام SKYD المتكامل",
      sub: "منصة ذكاء الحقول والزراعة الدقيقة",
      desc: "منظومة متكاملة متعددة الطبقات تم تصميمها وهندستها خصيصاً لمواجهة تحديات البيئة العراقية. نربط تكنولوجيا استشعار الأرض، والدرونات ذاتية القيادة، والخرائط الطيفية لقمر كوبرنيكوس Sentinel-2 الأوروبي، بذكاء اصطناعي سحابي لمواجهة الملوحة الشديدة، تبخر المياه، وموجات الحرارة الصحراوية الحارقة.",
      ctaPrimary: "تنشيط غرفة العمليات الحية",
      ctaSecondary: "عرض آلية تجميع الطائرة",
      stat1Val: "48 ساعة",
      stat1Label: "تنبؤ استباقي وقائي مسبق",
      stat2Val: "تقليل بنسبة 80%",
      stat2Label: "توفير استخدام المبيدات بالرش الموضعي",
      partnerTitle: "شراكة أكاديمية بحثية لتطوير الزراعة الوطنية بالتعاون مع الجامعات"
    },
    problem: {
      title: "التحديات الزراعية الطارئة في العراق",
      subtitle: "العقبات البيئية والمناخية الشديدة التي تهدد الأمن الغذائي الوطني مستنزفة الموارد الطبيعية",
      cards: [
        {
          title: "شح المياه والهدر بالري التقليدي",
          desc: "أكثر من 70% من المياه تفقد بلا ري فعلي بسبب الري بالسيح والغمر التقليدي مع غياب تام لمتابعة نسبة رطوبة التربة الفعلية.",
          stat: "70% هدر مائي"
        },
        {
          title: "موجات الحرارة المتطرفة فوق 50°م",
          desc: "درجات الحرارة الصحراوية التي تتجاوز 50 درجة مئوية تتلف المحاصيل كلياً. حماية المحصول تتطلب تحصينه بالمياه والبوتاسيوم استباقياً.",
          stat: "إجهاد حراري 50°م+"
        },
        {
          title: "ملوحة التربة وتدهور أرض الرافدين",
          desc: "الري العشوائي بدون قياس يرفع من تملح التربة، مما يؤدي لموت الجذور وتحول الأراضي الخصبة بمرور الوقت إلى أراضٍ سبخة عقيمة.",
          stat: "تملح التربة"
        },
        {
          title: "الآفات والأمراض سريعة الانتشار",
          desc: "الفطريات والحشرات الزاحفة تتفشى بمجرد تغير الرطوبة الجوية، مسببة خسائر فادحة تصل لـ 40% من المحصول لغياب الكشف المبكر.",
          stat: "40% خسائر سنوية"
        }
      ]
    },
    solution: {
      title: "منظومة SKYD البيئية المتكاملة",
      subtitle: "شبكة مراقبة وتحكم متعددة الطبقات تتصل لحظياً دون توقف",
      tagline: "تعاون ذكي مؤتمت كلياً لتنفيذ القرارات في الحقل مباشرة بدون الحاجة لتدخل بشري دائم",
      cards: [
        {
          title: "«العين» – طائرات الدرون",
          desc: "طائرات مسيرة ذكية تقوم بمسح الحقول ومراقبتها بالكاميرات الطيفية والحرارية، ومزودة بنظام رش كيميائي موضعي عالي الدقة."
        },
        {
          title: "«اللمسة» – الحساسات الأرضية",
          desc: "عقد لاسلكية متطورة (ESP32) تقيس رطوبة التربة على مستويين، مستويات المغذيات الكيميائية NPK، والتوصيل الكهربائي لملوحة التربة EC."
        },
        {
          title: "«قمر Sentinel-2» – الفضاء",
          desc: "التقاط الخرائط الطيفية لقمر كوبرنيكوس بدقة 10 أمتار للبكسل لتتبع مؤشرات الغطاء النباتي والمحتوى المائي كل 5 أيام تلقائياً."
        },
        {
          title: "«العقل» – الذكاء الاصطناعي",
          desc: "سيرفر FastAPI يحلل صور الدرون عبر YOLOv8، ويشغل محرك التنبؤ بالري ومحاكاة الحساسات الافتراضية، ومستشار Gemini AI."
        }
      ]
    },
    protocol: {
      title: "بروتوكول اللقاح الزراعي الاستباقي",
      subtitle: "الابتكار الجوهري للمشروع: حماية المحاصيل الوقائية ضد موجات الحرارة قبل حدوثها",
      edgeTitle: "التفوق البروتوكولي للمشروع",
      edgeDesc: "الأنظمة التقليدية تراقب جفاف وتلف المحصول بعد بدئه (رد فعل)، بينما يقيس نظام SKYD الضغط البخاري للطقس مسبقاً، ليقوم بتحصين النبات داخلياً بجرعة رطوبة وبوتاسيوم وقائية قبل الكارثة بـ 48 ساعة كاملة.",
      steps: [
        {
          time: "قبل 48 ساعة من موجة الحر",
          title: "التنبؤ الجوي والتقاط المؤشرات في السيرفر",
          desc: "يحلل السيرفر خرائط الطقس الواردة ويتنبأ بموجة حر جافة ومستويات إجهاد بخاري حرجة قادمة نحو المزرعة."
        },
        {
          time: "قبل 24 ساعة من موجة الحر",
          title: "تنشيط اللقاح الوقائي (VACCINE_BOOST)",
          desc: "تتلقى رادارات الري أمراً أوتوماتيكياً برفع رطوبة التربة إلى 78% وزيادة ضخ عنصر البوتاسيوم (K⁺) عبر خطوط الري لتدعيم قدرة الخلايا على حبس المياه."
        },
        {
          time: "أثناء موجة الحر الشديدة",
          title: "تحييد مرحلة الإجهاد التام",
          desc: "تواجه النبتة درجات الحرارة المرتفعة وهي في أفضل حالة ترطيب خلوي، مما يحمي ثغور الأوراق ويحافظ على عمليات التمثيل الضوئي."
        },
        {
          time: "النتيجة النهائية المثبتة",
          title: "تقليل الخسائر بنسبة تصل لـ 60%",
          desc: "تخرج المزرعة من موجة الحر بأقل خسائر ممكنة وبمستويات نمو طبيعية كلياً، دون أن يحرك المزارع إصبعاً واحداً."
        }
      ]
    },
    hardware: {
      title: "المواصفات الفنية لمنظومة العتاد",
      drone: {
        title: "طائرة الدرون الزراعية الاستطلاعية",
        slug: "العين",
        desc: "طائرة مسيرة ذاتية القيادة رباعية الدفع مصممة خصيصاً لمقاومة الرياح والأتربة في وسط وجنوب العراق. تعتمد على بروتوكول MAVLink للملاحة والاتصال الآمن ومزودة بنظام رش كيميائي دقيق.",
        specs: [
          { label: "بروتوكول الاتصال", value: "MAVLink مشفر مخصص" },
          { label: "سور الأمان الفني", value: "سياج جغرافي ذاتي في الطائرة" },
          { label: "مستشعرات التصوير", value: "الكاميرا ذكية وليست كاميرا حرارية" },
          { label: "نظام الرش", value: "بسعة 8 لتر" },
          { label: "محطة الشحن", value: "الشحن المغناطيسي ذاتي للمحطة" }
        ],
        explodedTitle: "آلية تجميع طائرة SKYD (رؤية هندسية منفصلة)",
        parts: [
          { id: "motor", name: "محركات بدون فرش عالية العزم", desc: "أربعة محركات احترافية ذات ملفات نحاسية مغلفة باللون الأحمر ومراوح خفيفة من الكربون المتين." },
          { id: "esc", name: "منظم السرعة الإلكتروني (ESC)", desc: "لوحة تحكم ديناميكية تمنع تلف المحرك نتيجة الأتربة أو السخونة العالية." },
          { id: "fc", name: "عقل الطيران SKYD FLIGHT", desc: "لوحة التحكم الرئيسية تحتوي على مستشعرات اتجاه ثلاثية فائقة الدقة لتوجيه الطائرة." },
          { id: "gps", name: "وحدة الملاحة عالية الدقة GPS/RTK", desc: "ملاح متصل بقمر جي بي اس يمنح الطائرة القدرة على تحديد المواقع بدقة مليمترية." },
          { id: "payload", name: "نظام الرش الميكانيكي الدقيق", desc: "خزان سفلي متين ونظام صمامات هيدروليكية يطلق رذاذ المبيد على مواضع الآفة فقط." },
          { id: "remote", name: "وحدة الإرسال واستقبال البيانات اللاسلكية", desc: "تستقبل توجيهات المسار وترسل إشارات الفيديو الطيفية إلى منصة التحكم." }
        ]
      },
      sensors: {
        title: "محطة الاستشعار الأرضية الذكية",
        slug: "اللمسة",
        desc: "جهاز استشعار لاسلكي يعمل بأقصى كفاءة طاقة معتمداً على معالج ESP32. يقوم بقياس شامل لمؤشرات رطوبة وملوحة ومغذيات التربة.",
        vseHeading: "محرك الحساس الافتراضي الذكي (VSE)",
        vseDesc: "نظراً لأن تغطية مزرعة بمساحة 50 هكتاراً بالحساسات الفعلية مكلف جداً للمزارع البسيط، قمنا بابتكار محرك الحساس الافتراضي (VSE). بالاعتماد على خوارزمية الاستكمال الرياضي (IDW)، يحسب النظام بدقة مستويات الرطوبة و NPK في أي نقطة بالمزرعة لم يوضع فيها مستشعر فيزيائي، مما يقلل التكاليف الإجمالية للشبكة بنسبة 75%.",
        explodedTitle: "آلية تجميع العقدة الأرضية (تكامل لوحة ESP32)",
        specs: [
          { label: "المعالج الدقيق", value: "رقاقة ESP32 ثنائية النواة" },
          { label: "الاتصال اللاسلكي", value: "بروتوكول LoRa لاسلكي طويل المدى" },
          { label: "المستشعرات الأرضية", value: "مستشعر NPK الكيميائي ومقياس EC الملوحة" },
          { label: "السلامة الوقائية", value: "كاشف حرائق بالأشعة تحت الحمراء (اتصال هاتفي تلقائي)" },
          { label: "هيكل الحماية", value: "أنبوب فايبر جلاس IP68 محكم الإغلاق" },
          { label: "مصدر الطاقة", value: "بطارية ليثيوم 18650 مع لوح شمسي مصغر" }
        ],
        parts: [
          { id: "casing", name: "أنبوب الحماية IP68 الشفاف", desc: "غطاء متين يقاوم الأتربة والمياه والمبيدات الكيميائية ويحمي اللوحات الإلكترونية." },
          { id: "mainpcb", name: "بلوحة الاتصال والتحكم SKYD", desc: "اللوحة الرئيسية المتكاملة وتضم رقاقة ESP32 وهوائي LoRa للمدى البعيد." },
          { id: "moisture", name: "صفيحة قياس الرطوبة V1.2", desc: "مجرفة تفاعلية تقيس الحث السعوي للرطوبة دون التأثر بتآكل التربة." },
          { id: "ecsoil", name: "مستشعر الملوحة والتوصيل EC", desc: "أقطاب معدنية حادة من الستيل المقاوم للصدأ لقياس توصيل الأملاح الكهربائي." },
          { id: "fire", name: "مستشعر الحريق البصري بالأشعة تحت الحمراء", desc: "يراقب اللهب والحرارة في الحقل ليرسل بلاغ اتصالات لاسلكي مع الإحداثيات الدقيقة للمزارع فوراً." },
          { id: "battery", name: "بطارية ليثيوم قابلة للشحن", desc: "بطارية 18650 سعة 3000 ملي أمبير محمية بنظام وقاية من الحرارة المرتفعة." },
          { id: "indicators", name: "وحدات صفارات الإنذار وضوء LED", desc: "مؤشرات تنبيه صوتية ومرئية في الحقل لمساعدة الفلاح على كشف أعطال الجهاز." }
        ]
      },
      satellite: {
        title: "بيانات قمر Sentinel-2 الأوروبي",
        slug: "المراقب الجوي",
        desc: "منظومة معالجة سحابية تلقائية تلتقط صور قمر كوبرنيكوس وتستخلص المؤشرات الحيوية لمزارع بلاد الرافدين لحظة بلحظة.",
        specs: [
          { label: "دقة التفاصيل الأرضية", value: "10 أمتار لكل بكسل" },
          { label: "تواتر تحديث البيانات", value: "تلقائي بالكامل كل 5 أيام" },
          { label: "المؤشرات المستخلصة", value: "NDVI, EVI, NDWI, NDRE" },
          { label: "مصدر جلب البيانات", value: "وكالة الفضاء الأوروبية (ESA)" },
          { label: "سرعة التحديث السحابي", value: "أقل من دقيقتين فور صدور الخرائط" }
        ]
      }
    },
    techStack: {
      title: "التكامل التكنولوجي للمشروع أمام اللجنة",
      frontend: "واجهة الاستخدام التفاعلية العريضة",
      backend: "السيرفر ومعالجة طلبات الحقل",
      ai: "الذكاء الاصطناعي والماتريكس الرياضي",
      items: [
        { name: "React 19 & TypeScript", category: "frontend", desc: "تكامل ممتاز يدعم الأنظمة التفاعلية والتحكم الشامل." },
        { name: "Tailwind CSS v4 & Motion", category: "frontend", desc: "تصاميم زجاجية متدفقة وحركات دخول انسيابية تليق بالعرض التقديمي." },
        { name: "FastAPI / Python 3.12", category: "backend", desc: "سيرفر سريع جداً يفك شفرات بيانات الحساسات والحقول." },
        { name: "PostgreSQL & SQLAlchemy", category: "backend", desc: "قاعدة بيانات علائقية لحفظ حدود المزارع والمواقع الجغرافية ومعرفات MAC." },
        { name: "LoRaWAN & WebSockets", category: "backend", desc: "قنوات تواصل لاسلكية تبث بيانات ورطوبة المزرعة في أجزاء من الثانية." },
        { name: "YOLOv8 Disease Model", category: "ai", desc: "شبكة عصبية تكتشف بؤر الآفات الزراعية بالاعتماد على تصنيف البكسلات لصور الدرون." },
        { name: "Gemini 3.5 Flash", category: "ai", desc: "وكيل ذكاء اصطناعي يقدم استشارات زراعية فورية متوافقة مع البيئة المحلية." },
        { name: "محرك VSE (IDW Interpolation)", category: "ai", desc: "خوارزمية رياضية لاستنتاج مستويات الرطوبة في النقاط غير المغطاة بحساسات." }
      ]
    },
    aiEngine: {
      title: "هيكلية عقول المحاكاة واتخاذ القرار",
      subtitle: "مركز اتخاذ القرار السحابي: تحويل الإشارات الطيفية إلى استجابة فيزيائية فورية",
      cards: [
        {
          title: "YOLOv8 لتصنيف وحصر الآفات",
          desc: "تحليل صور طائرات الدرون لتشخيص بقع الصدأ، التفحم الفطري، والحشرات بدقة 94.2% وتحديد موقعها جغرافياً.",
          badge: "متصل بتغذية البكسلات من الدرون"
        },
        {
          title: "محرك الحساس الافتراضي (VSE)",
          desc: "محاكاة رياضية ممتازة تحسب مستويات المغذيات الكيميائية ومخزون المياه في كافة أجزاء التربة دون تكلفة حساسات أرضية باهظة.",
          badge: "مدعوم بقراءات شبكة الحساسات"
        },
        {
          title: "مستشار الزراعة الذكي Gemini AI",
          desc: "ربط خرائط NDVI وحالات الطقس بذكاء اصطناعي سحابي يقدم للمزارع نصائح زراعية دقيقة مصاغة بطريقة بشرية باللغتين.",
          badge: "بروكسي خادم خلفي آمن"
        },
        {
          title: "محرك قرارات الري الطرفي الذاتي",
          desc: "برمجة أوتوماتيكية تقيم نسبة تبخر رطوبة التربة الحالية وموجات الأتربة لفتح وإغلاق منظمات الري بكفاءة بالغة.",
          badge: "حلقة تحكم مغلقة أوتوماتيكية"
        }
      ]
    },
    environmental: {
      title: "الأثر البيئي وحماية الموارد الطبيعية",
      subtitle: "حفظ تربة دجلة والفرات النادرة وصيانة المياه الجوفية من السموم",
      cards: [
        {
          title: "القضاء على الهدر الكيميائي",
          desc: "بدلاً من الرش العشوائي للمبيدات الذي يسمم المياه الجوفية، يقوم YOLOv8 بتحديد بؤرة المرض بدقة لتقوم الدرون بـ رش موضعي للنبات التالف فقط، مقللاً استهلاك الكيماويات بنسبة 80%."
        },
        {
          title: "إيقاف تدهور وتملح التربة",
          desc: "الري الذكي الممنهج يمنع تراكم المياه وتغدق التربة، وهي الظاهرة المؤدية لتركز الأملاح القاتلة للجذور في السطح الخارجي للتربة الطينية."
        },
        {
          title: "حماية التوازن البيولوجي والحشرات النافعة",
          desc: "تخفيض المبيدات الزائد يضمن حماية حشرات التلقيح (كالنحل) والكائنات المجهرية النافعة لخصوبة جذور المزرعة الطبيعية."
        }
      ]
    },
    carbon: {
      title: "أرصدة الكربون ودعم طموح الاقتصاد الأخضر",
      subtitle: "تحويل ممارسات الاستدامة الذكية إلى عوائد مالية استباقية وأرصدة رقمية معتمدة",
      cards: [
        {
          title: "إلغاء البصمة الكربونية للمعدات",
          desc: "استبدال الآليات الزراعية والجرارات الثقيلة (التي تعمل بالديزل وتضغط التربة) بدرونات كهربائية خفيفة تطير بهندسة مسار مثالية."
        },
        {
          title: "تعزيز عزل غاز ثاني أكسيد الكربون",
          desc: "الإدارة الدقيقة للري تجعل النبات ينمو بجذور أكثر عمقاً وصحة في التربة، مما يعني تزايد امتصاص وعزل كميات ضخمة من غاز CO₂ في جوف الطين."
        },
        {
          title: "تحقيق دخل إضافي عبر بيع أرصدة الكربون",
          desc: "بياناتنا الزراعية الدقيقة والمثبتة (Data-Driven) تعمل كدليل رقمي قاطع يتيح للمزارع إصدار شهادات كربون وبيعها للشركات العالمية والمحلية كمصدر ربح دائم."
        }
      ]
    },
    cropQuality: {
      title: "تأثير نظام SKYD على جودة المحاصيل المنتجة",
      subtitle: "توسيع هامش الربح وتصدير أغذية عراقية بمواصفات وجودة عالمية",
      cards: [
        {
          title: "رفع السكريات والقيمة الغذائية (Brix)",
          desc: "الري بالغمر المفرط يغسل المغذيات العميقة ويخفف تركيز الثمار. الري الدقيق يضمن توازن المعادن، لإنتاج ثمار غنية بأعلى نسب فيتامينات ومعادن وتصنيفها كدرجة ممتازة (Grade A)."
        },
        {
          title: "منع تشوه الثمار وتشقق الرمان والطماطم",
          desc: "التذبذب المفاجئ بين الجفاف الشديد والري المفرط يشق جدران ثمار الطماطم والرمان. الموازنة المستمرة للرطوبة تمنع التشوهات كلياً وتخرج محصولاً متجانساً فائق المظهر."
        },
        {
          title: "محاصيل خالية من متبقيات السموم الكيميائية",
          desc: "الرش الموضعي الدقيق يخرج أطعمة شبه عضوية ونظيفة تماماً، مما يطيل عمرها الافتراضي على الأرفف ويطابق أعلى مواصفات التصدير الدولية (Global G.A.P)."
        }
      ]
    },
    security: {
      title: "الأمان السيبراني والجدوى الاقتصادية العالية للبلاد",
      subtitle: "ثقة مطلقة: تشفير تام وحماية الخواص المزرعية مع تخفيض شامل للتكلفة",
      cards: [
        {
          title: "عزل أوتوماتيكي لبيانات المزارعين",
          desc: "تطبيق مبدأ تداخل البيانات التام عبر تشفير خاص، لتأمين خرائط كل مزرعة عبر ربطه بمعرف الماك الفيزيائي (MAC Address) دون تداخل قنوات البيانات."
        },
        {
          title: "عائد فوري وتكلفة عتاد اقتصادية جداً",
          desc: "الاعتماد على متحكمات ESP32 الدقيقة المفتوحة يقلل تكلفة العتاد بنسبة خيالية، ليسترد المزارع تكلفة المكونات كاملة خلال موسم قطاف واحد فقط بفضل التوفير بمبيدات ومياه الحقل."
        },
        {
          title: "التكامل والتوجيه الآلي للجرارات والمكائن",
          desc: "تصميم بنية المستقبل لتحويل الخرائط الطيفية المأخوذة من الدرون لمسارات رقمية توجه مباشرة الجرارات الزراعية ذاتية التوجيه مكملة أعمال المزرعة أوتوماتيكياً."
        }
      ]
    },
    fireResponse: {
      title: "بروتوكول الاستجابة الذكية وسلسلة كشف الحرائق",
      subtitle: "كشف مبكر وإنقاذ سريع للمساحات الواسعة بالاتصال التفاعلي اللاسلكي",
      steps: [
        {
          title: "كشف محلي سريع في متحكم ESP32",
          desc: "حساسات الحرارة والدخان المتكاملة (MQ-2) تطبق خوارزمية (Rate of Rise) محلياً لرصد الطفرات المفاجئة لمعدل سخونة الهواء بالأجزاء الحقلية."
        },
        {
          title: "إطلاق نداء طوارئ مشفر عبر بث LoRa لاسلكي",
          desc: "في أجزاء من الثانية يتم بث شفرة الحريق وتوقيتها مقترنة بمعرف المستشعر الجغرافي الفريد عبر موجات الراديو بعيدة المدى لتخطي عوائق التضاريس."
        },
        {
          title: "استقبال وترحيل الإشارة عبر طائرة الدرون",
          desc: "تحلق طائرة الدرون الاستطلاعية وتعمل بمثابة بوابة اتصال متنقلة (Mobile Gateway) تلتقط النجدة الكهرومغناطيسية وترحلها للسيرفر فوراً."
        },
        {
          title: "معالجة سحابية وتنبيه فوري للمزارع والدفاع",
          desc: "يترجم السيرفر الإشارة فورياً مبرزاً موقع الحريق الجغرافي وإلحاق تنبيه إنقاذ فوري للمزارع عبر الواتساب والرسائل القصيرة للسيطرة السريعة."
        }
      ]
    },
    dashboard: {
      title: "غرفة عمليات ذكاء الحقول ومحطة التحكم",
      subtitle: "متابعة لحظية لقراءات الحساسات وسجل طيران الدرونات مع محاكاة الري",
      tabs: {
        map: "الخريطة الحقلية التفاعلية",
        telemetry: "مؤشرات الحساسات الفورية",
        irrigation: "تحكم الري وبث التلقيح",
        alerts: "خلية رصد الحرائق والطوارئ",
        advisor: "مستشار الذكاء الاصطناعي الرافدين"
      },
      map: {
        title: "منطقة حقل زراعة طارق - العراق",
        interactiveDesc: "محاكاة خريطة تفاعلية تعرض الغطاء النباتي للمزرعة (مؤشر NDVI الطيفي) مع موازنة مسار استطلاع الدرون وقراءات الحساسات النشطة.",
        btnLaunch: "إطلاق مسيرة الاستطلاع الجوي",
        btnSimulate: "تحديث شفرة الحساسات الأرضية",
        status: "حالة طيران الطائرة",
        altitude: "الارتفاع المترولوجي",
        speed: "سرعة الطيران",
        battery: "متبقي البطارية"
      },
      advisor: {
        title: "مستشار SKYD الوطني المتكامل",
        placeholder: "مستشارك جاهز لمساعدتك في تخطيط السماد، إزالة الملوحة، أو مواجهة الحرارة الصحراوية...",
        disclaimer: "مدعوم بنظام معالجة سحابي مشفر. قراءات مستشار الذكاء الاصطناعي متكاملة مع معهد وزارة التعليم للموارد المائية وزراعة الأراضي القاحلة.",
        welcome: "السلام عليكم ورحمة الله وبركاته. أنا مبرمج الزراعة والدعم الذكي لمنصة SKYD. تفضل بطرح أي سؤال فني لمساعدتك في تنمية وتخصيص محاصيل المزرعة والتفوق بجودة الانتاج في العراق.",
        send: "إرسال التوجيه"
      }
    },
    impact: {
      title: "بيانات الأثر الواقعي والنمو الوطني المستقبلي",
      subtitle: "حسابات تنبؤ دقيقة مقدرة بالتعاون مع مراكز البحوث لتدشين نظام SKYD في العراق",
      stats: [
        { val: "70%↓", label: "تخفيض هدر المياه الصالحة", desc: "الحفاظ التام على رصيد المخزون المائي من خلال حلقة سقي الكترونية خادمة." },
        { val: "60%↓", label: "تفادي اجهادات الحرارة القاسية", desc: "عبر تفعيل بروتوكول الري التحصيني الاستباقي قبل وصول طفرات الصيف." },
        { val: "40%↑", label: "زيادة حجم ووفرة المحاصيل النهائية", desc: "نتيجة الحصر الفوري لآفات الفطور عبر صور الدرون الموجهة بـ YOLOv8." },
        { val: "94.2%", label: "دقة كشف الآفات من البكسل الجغرافي", desc: "تفوق فائق في كشف الآفات الفطرية مقارنة بالعين المجردة وبسرعة قياسية." }
      ],
      markets: {
        title: "الفرص السوقية الإقليمية المستهدفة",
        iraqName: "أراضي العراق الزراعية القابلة للزراعة",
        iraqVal: "8 مليون هكتار طيني خصيب",
        menaName: "مساحات الحقول في الشرق الأوسط",
        menaVal: "أكثر من 200 مليون هكتار محتمل",
        globalName: "حجم سوق الزراعة الدقيقة العالمي 2026",
        globalVal: "14.4 مليار دولار أمريكي"
      }
    },
    future: {
      title: "الرؤية المستقبلية وخارطة التوسع لنظام SKYD",
      roadmap: [
        { title: "الخريطة التفصيلية للتوسع المستقبلي", desc: "نشر حساسية الأجهزة الذكية في المناطق العراقية." },
        { title: "منصات الشحن الأوتوماتيكية المغلقة", desc: "تصنيع غطاء مقاوم للماء تنزل فيه طائرة الدرون لشحن طاقتها لاسلكياً والإقلاع ذاتياً دون عمالة." },
        { title: "المكاملة الكاملة مع الحاصدات الذاتية", desc: "ربط خرائط NDVI الرقمية ومساراتها بحاصدات وبذارات الزراعة لتفادي الضغط وتلقيم الأسمدة لحظياً." }
      ],
      finalLabel: "بواسطة دلتا وولف (BY DELTA WOLF)",
      finalQuote: "نظام SKYD ليس مجرد تطبيق حقل، إنه البصمة الرقمية لمستقبل الزراعة الدقيقة في العراق والرافدين"
    }
  }
};
