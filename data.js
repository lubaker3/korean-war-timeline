/* ==========================================================================
   KOREAN WAR TIMELINE EXPERIENCE — EXPANDED HISTORICAL DATASET (27 EVENTS)
   24 unique events strictly within 1950–1953 + 2 Pre-War + 1 Post-Armistice.
   All coordinates in true (lon, lat); projected dynamically via KW_GEO bounds.
   ========================================================================== */

window.KW_DATA = {
  /* Verified Public-Domain Archival Film Library (NARA / DoD / Internet Archive / Wikimedia) */
  films: {
    thisIsKorea: {
      title: "This Is Korea! (John Ford, 1951 · Archive.org)",
      url: "https://archive.org/details/gov.ntis.ava18577vnb1"
    },
    winterWar: {
      title: "Big Picture: Winter War — Inchon, Seoul &amp; Pyongyang (NARA)",
      url: "https://archive.org/details/gov.archives.arc.2569707"
    },
    secondSeoul: {
      title: "UN Forces in the Second Battle of Seoul (Wikimedia)",
      url: "https://commons.wikimedia.org/wiki/File:UN_forces_during_the_Second_Battle_of_Seoul,_1950.webm"
    },
    chosinHungnam: {
      title: "With the Marines: Chosin to Hungnam (USMC · Archive.org)",
      url: "https://archive.org/details/81594-us-navy-with-the-marines-chosin-to-hungnam-vwr"
    },
    turkishBrigade: {
      title: "Turkish Brigade &amp; U.S. 1st Cav Div, Dec 1950 (NARA)",
      url: "https://commons.wikimedia.org/wiki/File:Korean_War_Turkish_Brigade_and_US_1_Cav_Div_Dec_1-2_1950.ogv"
    },
    chineseEnter: {
      title: "Big Picture: Chinese Reds Enter the Korean War (NARA)",
      url: "https://archive.org/details/gov.archives.arc.2569442"
    },
    airForceStory: {
      title: "Air Force Story: Korea, The Final Phase (DoD · Archive.org)",
      url: "https://archive.org/details/gov.dod.dimoc.38550"
    },
    windUp: {
      title: "Big Picture: Korean Wind-Up — Truce &amp; POWs (NARA)",
      url: "https://archive.org/details/gov.archives.arc.2569505"
    }
  },

  /* Rivers in real [lon, lat] waypoints */
  rivers: [
    { name: "Yalu River", pts: [[124.30,40.02],[124.65,40.25],[125.05,40.48],[125.55,40.66],[126.15,40.98],[126.75,41.35],[127.32,41.48],[128.02,41.42],[128.08,42.02]] },
    { name: "Tumen River", pts: [[128.08,42.02],[128.75,42.10],[129.35,42.36],[129.88,42.85],[130.35,42.98],[130.68,42.30]] },
    { name: "Chongchon River", pts: [[125.60,39.62],[125.95,39.82],[126.35,39.96],[126.75,40.18]] },
    { name: "Taedong River", pts: [[125.18,38.80],[125.55,38.94],[125.78,39.04],[126.15,39.28],[126.42,39.55]] },
    { name: "Imjin River", pts: [[126.64,37.80],[126.86,37.96],[127.08,38.08],[127.25,38.28],[127.48,38.48]] },
    { name: "Han River", pts: [[126.55,37.74],[126.82,37.60],[127.02,37.53],[127.32,37.54],[127.68,37.38],[128.08,37.18]] },
    { name: "Nakdong River", pts: [[128.92,35.08],[128.75,35.34],[128.48,35.42],[128.42,35.68],[128.36,36.02],[128.44,36.44],[128.80,36.68]] }
  ],

  /* Reference theater cities */
  cities: [
    { name: "SEOUL", lon: 126.978, lat: 37.566, major: true, dx: 12, dy: 4 },
    { name: "PYONGYANG", lon: 125.762, lat: 39.039, major: true, dx: 8, dy: 3 },
    { name: "PUSAN", lon: 129.075, lat: 35.180, major: true, dx: 8, dy: 4 },
    { name: "INCHON", lon: 126.705, lat: 37.456, dx: -52, dy: 18 },
    { name: "TAEGU", lon: 128.60, lat: 35.87, dx: -44, dy: -6 },
    { name: "TAEJON", lon: 127.385, lat: 36.35, dx: 8, dy: 4 },
    { name: "WONSAN", lon: 127.44, lat: 39.15, dx: 8, dy: 3 },
    { name: "HUNGNAM", lon: 127.62, lat: 39.83, dx: 8, dy: 3 },
    { name: "SINUIJU", lon: 124.398, lat: 40.10, dx: -48, dy: -5 },
    { name: "CHONGJIN", lon: 129.78, lat: 41.79, dx: -16, dy: -7 },
    { name: "PANMUNJOM", lon: 126.678, lat: 37.956, dx: -66, dy: -5 }
  ],

  dmzLine: [
    [126.18, 37.76], [126.45, 37.82], [126.68, 37.95], [126.92, 38.12],
    [127.18, 38.28], [127.45, 38.34], [127.76, 38.30], [128.08, 38.36],
    [128.38, 38.62]
  ],

  /* Nine discrete timeline phases */
  phases: [
    {
      id: "prewar",
      buttonHtml: "1945–1949<span class='hide-xs'> | <em>The</em> Pre-War <em>Period</em></span>",
      shortLabel: "1945–1949",
      eyebrow: "POST-WORLD WAR II DIVISION",
      legendYear: "1945–49",
      legendSub: "PRE-WAR",
      isTextYear: true,
      bannerTitle: "Division at the 38th Parallel",
      bannerSub: "Two rival Korean states emerge amidst rising Cold War tensions",
      dimLegend: true,
      chartBg: "chart_1950",
      chartScrollCol: 0,
      hasIntroModal: true,
      intro: {
        eyebrow: "1945–1949 · HISTORICAL CONTEXT",
        title: "The Pre-War Period",
        paragraphs: [
          "Following Japan’s surrender in August 1945, the Korean Peninsula was temporarily split along the 38th parallel into Soviet and American occupation zones. Intended only to accept Japan’s surrender, the line hardened into a permanent political divide.",
          "In 1948, separate governments were founded: the Republic of Korea (ROK) in Seoul under Syngman Rhee, and the Democratic People’s Republic of Korea (DPRK) in Pyongyang under Kim Il-sung.",
          "Throughout 1949 and early 1950, deadly border clashes erupted along the 38th parallel while North Korea received heavy Soviet armor, artillery, and aircraft—setting the stage for June 1950."
        ],
        stats: [
          { val: "Aug 1945", lbl: "38th Parallel Drawn" },
          { val: "2 States", lbl: "Established in 1948" },
          { val: "135,000+", lbl: "KPA Invasion Force" }
        ]
      },
      commPolys: [[[120,45],[133,45],[133,38.0],[120,38.0]]],
      unPolys: [[[120,38.0],[133,38.0],[133,31],[120,31]]],
      frontline: [[124.8,38.0],[129.6,38.0]],
      baseOpacity: 0.48,
      arrows: []
    },
    {
      id: "jun1950",
      buttonHtml: "Jun 1950",
      shortLabel: "Jun 1950",
      eyebrow: "AS OF JULY 1950",
      legendYear: "1950",
      legendSub: "JUN–JUL",
      bannerTitle: "Invasion &amp; Early Delay",
      bannerSub: "North Korean forces seize Seoul and drive south toward Taejon",
      chartBg: "chart_1950",
      chartScrollCol: 8,
      commPolys: [
        [[120,45],[133,45],[133,36.8],[129.55,36.8],[128.9,36.6],[128.1,36.75],[127.45,36.55],[126.9,36.75],[126.1,36.7],[120,36.8]]
      ],
      unPolys: [
        [[120,36.8],[126.1,36.7],[126.9,36.75],[127.45,36.55],[128.1,36.75],[128.9,36.6],[129.55,36.8],[133,36.8],[133,31],[120,31]]
      ],
      frontline: [[126.1,36.7],[126.9,36.75],[127.45,36.55],[128.1,36.75],[128.9,36.6],[129.55,36.8]],
      arrows: [
        { side: "comm", pts: [[126.7,38.35],[126.85,37.9],[126.98,37.55]] },
        { side: "comm", pts: [[127.35,38.35],[127.25,37.7],[127.08,37.15]] },
        { side: "comm", pts: [[128.25,38.30],[128.45,37.5],[128.65,36.95]] },
        { side: "comm", pts: [[127.0,37.35],[127.18,36.85],[127.38,36.42]] }
      ]
    },
    {
      id: "sep1950",
      buttonHtml: "Sep 1950",
      shortLabel: "Sep 1950",
      eyebrow: "AS OF SEPTEMBER 1950",
      legendYear: "1950",
      legendSub: "SEP",
      bannerTitle: "Pusan Perimeter &amp; Inchon",
      bannerSub: "UN forces hold the southeast pocket and strike behind enemy lines",
      chartBg: "chart_1950",
      chartScrollCol: 10,
      commPolys: [[[120,45],[133,45],[133,31],[120,31]]],
      unPolys: [
        [[129.65,36.12],[129.25,36.14],[128.65,36.12],[128.34,35.92],[128.32,35.56],[128.42,35.16],[128.28,34.80],[129.85,34.80],[129.85,36.12]],
        [[126.32,37.62],[126.86,37.62],[126.90,37.32],[126.32,37.32]],
        [[125.9,33.75],[127.2,33.75],[127.2,33.0],[125.9,33.0]]
      ],
      frontline: [[129.45,36.12],[128.65,36.12],[128.34,35.92],[128.32,35.56],[128.42,35.16],[128.28,34.85]],
      arrows: [
        { side: "un", pts: [[125.4,37.05],[126.0,37.25],[126.62,37.44]] },
        { side: "un", pts: [[126.75,37.46],[126.98,37.55]] },
        { side: "un", pts: [[128.42,35.75],[127.8,36.25],[127.28,36.85]] }
      ]
    },
    {
      id: "nov1950",
      buttonHtml: "Nov 1950",
      shortLabel: "Nov 1950",
      eyebrow: "AS OF NOVEMBER 1950",
      legendYear: "1950",
      legendSub: "OCT–NOV",
      bannerTitle: "UN Drive to the Yalu",
      bannerSub: "Pyongyang &amp; Wonsan fall before Chinese intervention strikes",
      chartBg: "chart_1950",
      chartScrollCol: 12,
      commPolys: [
        [[120,45],[133,45],[133,41.6],[129.65,41.75],[129.2,41.4],[128.4,41.25],[127.6,41.15],[126.9,41.0],[126.2,40.4],[125.6,40.25],[124.75,40.15],[124.15,39.95],[120,40.0]]
      ],
      unPolys: [
        [[120,40.0],[124.15,39.95],[124.75,40.15],[125.6,40.25],[126.2,40.4],[126.9,41.0],[127.6,41.15],[128.4,41.25],[129.2,41.4],[129.65,41.75],[133,41.6],[133,31],[120,31]]
      ],
      frontline: [[124.4,40.05],[124.75,40.15],[125.6,40.25],[126.2,40.4],[126.9,41.0],[127.6,41.15],[128.4,41.25],[129.2,41.4],[129.75,41.78]],
      arrows: [
        { side: "un", pts: [[126.6,37.85],[126.1,38.45],[125.78,39.02],[125.35,39.65]] },
        { side: "un", pts: [[127.45,39.15],[127.60,39.78],[127.24,40.42]] },
        { side: "comm", pts: [[124.4,40.6],[125.25,40.15],[125.82,39.70]] },
        { side: "comm", pts: [[126.9,41.35],[127.12,40.82],[127.20,40.52]] }
      ]
    },
    {
      id: "jan1951",
      buttonHtml: "Jan 1951",
      shortLabel: "Jan 1951",
      eyebrow: "AS OF JANUARY 1951",
      legendYear: "1951",
      legendSub: "DEC–JAN",
      bannerTitle: "Chinese Winter Offensive",
      bannerSub: "PVA forces retake Seoul and drive UN armies south of the 37th parallel",
      chartBg: "chart_1951",
      chartScrollCol: 15,
      commPolys: [
        [[120,45],[133,45],[133,37.35],[129.3,37.35],[128.65,37.05],[127.95,37.18],[127.15,36.98],[126.45,37.08],[125.6,37.1],[120,37.1]]
      ],
      unPolys: [
        [[120,37.1],[125.6,37.1],[126.45,37.08],[127.15,36.98],[127.95,37.18],[128.65,37.05],[129.3,37.35],[133,37.35],[133,31],[120,31]]
      ],
      frontline: [[126.2,37.08],[127.15,36.98],[127.95,37.18],[128.65,37.05],[129.3,37.35]],
      arrows: [
        { side: "comm", pts: [[125.78,39.0],[126.35,38.25],[126.92,37.56],[127.08,37.16]] },
        { side: "comm", pts: [[127.3,39.2],[127.65,38.35],[127.95,37.45]] },
        { side: "un", dashed: true, pts: [[127.65,39.82],[128.55,39.15],[129.35,37.25],[129.15,35.3]] }
      ]
    },
    {
      id: "1951",
      buttonHtml: "1951",
      shortLabel: "1951",
      eyebrow: "AS OF OCTOBER 1951",
      legendYear: "1951",
      legendSub: "MAR–NOV",
      bannerTitle: "Line Kansas &amp; Stalemate",
      bannerSub: "UN recaptures Seoul, relieves MacArthur, and locks the central front",
      chartBg: "chart_1951",
      chartScrollCol: 18,
      commPolys: [
        [[120,45],[133,45],[133,38.68],[128.4,38.65],[128.05,38.35],[127.65,38.32],[127.25,38.30],[126.85,38.05],[126.42,37.82],[125.9,37.75],[120,37.8]]
      ],
      unPolys: [
        [[120,37.8],[125.9,37.75],[126.42,37.82],[126.85,38.05],[127.25,38.30],[127.65,38.32],[128.05,38.35],[128.4,38.65],[133,38.68],[133,31],[120,31]]
      ],
      frontline: [[126.15,37.76],[126.42,37.82],[126.85,38.05],[127.25,38.30],[127.65,38.32],[128.05,38.35],[128.4,38.65]],
      arrows: [
        { side: "un", pts: [[127.05,37.18],[126.98,37.55],[127.05,37.98]] },
        { side: "un", pts: [[127.85,37.35],[127.98,37.92],[128.02,38.28]] }
      ]
    },
    {
      id: "1952",
      buttonHtml: "1952",
      shortLabel: "1952",
      eyebrow: "AS OF OCTOBER 1952",
      legendYear: "1952",
      legendSub: "STALEMATE",
      bannerTitle: "War of the Outpost Hills &amp; Air",
      bannerSub: "MiG Alley jet duels and brutal trench battles while truce talks stall",
      chartBg: "chart_1952",
      chartScrollCol: 29,
      commPolys: [
        [[120,45],[133,45],[133,38.65],[128.38,38.63],[128.06,38.36],[127.72,38.31],[127.32,38.34],[126.92,38.12],[126.52,37.85],[126.0,37.76],[120,37.8]]
      ],
      unPolys: [
        [[120,37.8],[126.0,37.76],[126.52,37.85],[126.92,38.12],[127.32,38.34],[127.72,38.31],[128.06,38.36],[128.38,38.63],[133,38.65],[133,31],[120,31]]
      ],
      frontline: [[126.15,37.76],[126.52,37.85],[126.92,38.12],[127.32,38.34],[127.72,38.31],[128.06,38.36],[128.38,38.63]],
      arrows: [
        { side: "comm", pts: [[127.22,38.58],[127.22,38.30]] },
        { side: "un", pts: [[127.55,38.10],[127.55,38.32]] }
      ]
    },
    {
      id: "1953",
      buttonHtml: "1953",
      shortLabel: "1953",
      eyebrow: "AS OF JULY 1953",
      legendYear: "1953",
      legendSub: "ARMISTICE",
      bannerTitle: "Final Battles, POWs &amp; Armistice",
      bannerSub: "Operation Little Switch, Pork Chop Hill, and the July 27 truce",
      chartBg: "chart_1953",
      chartScrollCol: 41,
      commPolys: [
        [[120,45],[133,45],[133,38.64],[128.38,38.62],[128.08,38.36],[127.76,38.30],[127.45,38.34],[127.18,38.28],[126.92,38.12],[126.68,37.95],[126.45,37.82],[126.18,37.76],[120,37.76]]
      ],
      unPolys: [
        [[120,37.76],[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62],[133,38.64],[133,31],[120,31]]
      ],
      frontline: [[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62]],
      isDmz: true,
      arrows: [{ side: "comm", pts: [[127.55,38.68],[127.52,38.34]] }]
    },
    {
      id: "postwar",
      buttonHtml: "<em>The</em> Post-Armistice <em>Years</em>",
      shortLabel: "Post-Armistice",
      eyebrow: "1953–PRESENT",
      legendYear: "1953+",
      legendSub: "DMZ &amp; LEGACY",
      isTextYear: true,
      bannerTitle: "An Unended Conflict &amp; Remembrance",
      bannerSub: "The DMZ remains fortified while Busan and Washington honor the fallen",
      dimLegend: true,
      chartBg: "chart_1953",
      chartScrollCol: 46,
      hasIntroModal: true,
      intro: {
        eyebrow: "1953–PRESENT · LEGACY",
        title: "The Post-Armistice Years",
        paragraphs: [
          "Signed on July 27, 1953, the Korean Armistice Agreement halted open hostilities—yet no formal peace treaty has ever replaced it. The two Koreas remain divided by the 4-kilometer-wide Demilitarized Zone (DMZ).",
          "The war devastated Korea, killing an estimated 2 to 3 million civilians alongside hundreds of thousands of combatants from North and South Korea, China, the United States, and 20 allied United Nations nations.",
          "Memorials stand at the United Nations Memorial Cemetery in Busan, at the Honolulu Memorial, and at the Korean War Veterans Memorial in Washington, D.C., where the Wall of Remembrance bears more than 43,000 names."
        ],
        stats: [
          { val: "250 km", lbl: "Length of the DMZ" },
          { val: "21 Nations", lbl: "UN Coalition Support" },
          { val: "2.5M+", lbl: "Estimated Total Dead" }
        ]
      },
      commPolys: [[[120,45],[133,45],[133,38.64],[128.38,38.62],[128.08,38.36],[127.76,38.30],[127.45,38.34],[127.18,38.28],[126.92,38.12],[126.68,37.95],[126.45,37.82],[126.18,37.76],[120,37.76]]],
      unPolys: [[[120,37.76],[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62],[133,38.64],[133,31],[120,31]]],
      frontline: [[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62]],
      isDmz: true,
      baseOpacity: 0.44,
      arrows: []
    }
  ],

  /* 27 Unique Events (24 strictly inside 1950–1953) */
  events: [
    /* --- PRE-WAR (1945–1949) --- */
    {
      id: "kw01",
      ref: "FILE KW-001 · DIPLOMATIC RECORD",
      title: "Division at the 38th Parallel",
      shortTitle: "Division of Korea",
      dateLabel: "Aug 1945",
      startDate: "15 AUG 1945", endDate: "15 AUG 1948",
      phases: ["prewar"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 127.00, lat: 38.00, cardPos: [420, 300],
      gallery: ["kw01"],
      film: "thisIsKorea",
      photoCaption: "Official Japanese surrender ceremony in Seoul, September 1945, formally opening the U.S. occupation south of 38°N.",
      reelBeats: [
        "August 1945: Japan surrenders control of Korea after 35 years of colonial rule.",
        "U.S. and Soviet officials divide the peninsula temporarily at the 38th parallel.",
        "By 1948, rival governments are established in Seoul (ROK) and Pyongyang (DPRK)."
      ],
      location: "Seoul &amp; 38th Parallel",
      command: "Lt. Gen. J.R. Hodge / Col. Gen. T. Shtykov",
      outcome: "Permanent political split into ROK &amp; DPRK",
      forcesUn: "U.S. XXIV Corps occupation force; ROK interim government under Syngman Rhee.",
      forcesComm: "Soviet 25th Army occupation force; North Korean People's Committee under Kim Il-sung.",
      loggedBy: "J.R. Hodge", approvedBy: "U.S. State Dept.",
      flags: ["USA", "USSR", "ROK", "DPRK"],
      chartStart: 0.0, chartSpan: 2.8,
      prose: [
        "At the close of World War II, Japan surrendered control over the Korean Peninsula. On August 10–11, 1945, American planners hastily proposed the 38th parallel as a temporary boundary: Soviet forces would accept Japan’s surrender to the north, and U.S. forces to the south.",
        "Escalating Cold War distrust froze that boundary into two separate nations by 1948—setting the stage for one of the bloodiest conflicts of the twentieth century."
      ],
      nbFacts: [
        { k: "Boundary", v: "38° North Latitude (~305 km wide)" },
        { k: "Governments", v: "ROK (Aug 1948) · DPRK (Sep 1948)" },
        { k: "Context", v: "Hardening Cold War spheres" }
      ],
      nbQuote: "“What was meant as a temporary line of military convenience became a fracture between two worlds.”"
    },
    {
      id: "kw02",
      ref: "FILE KW-002 · INTELLIGENCE BRIEF",
      title: "Border Skirmishes &amp; Build-Up",
      shortTitle: "38th Parallel Clashes",
      dateLabel: "1949–1950",
      startDate: "01 JAN 1949", endDate: "24 JUN 1950",
      phases: ["prewar"], side: "comm", major: false, layout: "photo-left",
      lon: 126.56, lat: 37.97, cardPos: [870, 290],
      gallery: ["kw02", "gen_splash"],
      film: "thisIsKorea",
      photoCaption: "Soviet-built T-34/85 armor of the type supplied to the Korean People’s Army ahead of the June 1950 invasion.",
      reelBeats: [
        "1949: U.S. and Soviet occupation combat troops withdraw from Korea.",
        "Hundreds of deadly artillery duels erupt near Kaesong and the Ongjin Peninsula.",
        "Soviet T-34 tanks and returning Chinese Civil War veterans bolster KPA invasion strength."
      ],
      location: "Kaesong &amp; Ongjin Peninsula",
      command: "Kim Il-sung / Syngman Rhee",
      outcome: "Soviet approval of full-scale invasion",
      forcesUn: "ROK Army (~98,000 troops, light infantry, no heavy tanks) advised by U.S. KMAG.",
      forcesComm: "Korean People’s Army (~135,000 troops, 150+ T-34/85 tanks) backed by USSR &amp; PRC.",
      loggedBy: "KMAG Intel", approvedBy: "FEC Tokyo",
      flags: ["DPRK", "ROK", "USSR", "PRC"],
      chartStart: 3.0, chartSpan: 1.85,
      prose: [
        "Following the withdrawal of Soviet troops in late 1948 and U.S. combat units in June 1949, hundreds of armed raids shook the 38th parallel, particularly near Kaesong and the Ongjin Peninsula.",
        "Returning Korean veterans of the Chinese Civil War bolstered the Korean People’s Army (KPA), while the Soviet Union supplied T-34/85 tanks, heavy artillery, and aircraft. In early 1950, Stalin granted Kim Il-sung approval for a full-scale offensive."
      ],
      nbFacts: [
        { k: "KPA Strength", v: "~135,000 troops, 150+ T-34 tanks" },
        { k: "ROK Strength", v: "~98,000 troops, light arms only" },
        { k: "Flashpoint", v: "Ongjin Peninsula &amp; Kaesong" }
      ],
      nbQuote: "“By spring 1950, the question along the parallel was no longer if, but when.”"
    },

    /* --- 1950 (11 EVENTS) --- */
    {
      id: "kw03",
      ref: "FILE KW-003 · ACTION REPORT",
      title: "North Korean Invasion &amp; First Battle of Seoul",
      shortTitle: "Invasion &amp; Fall of Seoul",
      dateLabel: "25–28 Jun 1950",
      startDate: "25 JUN 1950", endDate: "28 JUN 1950",
      phases: ["jun1950"], side: "comm", major: true, layout: "parchment-left",
      streamer: "UN DEFENSIVE 1950",
      lon: 126.978, lat: 37.566, cardPos: [400, 260],
      gallery: ["kw03", "gen_seoul"],
      film: "thisIsKorea",
      photoCaption: "Early 1950 anti-tank crews scrambled to stop Soviet-built T-34/85 spearheads driving toward Seoul.",
      reelBeats: [
        "June 25, 1950 · 04:00: North Korean forces pour south across the 38th parallel.",
        "Outgunned ROK divisions fall back as Seoul is evacuated and Han bridges are blown.",
        "June 27: UN Security Council passes Resolution 83 authorizing military defense."
      ],
      location: "38th Parallel to Seoul",
      command: "Choe Yong-gon / Chae Byong-duk",
      outcome: "Seoul captured; UN enters war",
      forcesUn: "ROK 1st, 6th &amp; 7th Inf. Divs.; emergency U.S. Far East Air Forces &amp; naval units.",
      forcesComm: "KPA I &amp; II Corps spearheaded by the 105th Armored Brigade (T-34/85 tanks).",
      loggedBy: "Gen. W.F. Dean", approvedBy: "UNC HQ",
      flags: ["DPRK", "ROK", "USA", "UN"],
      chartStart: 9.2, chartSpan: 0.85,
      prose: [
        "At 4:00 a.m. on Sunday, June 25, 1950, North Korean People’s Army divisions crossed the 38th parallel behind artillery barrages and T-34/85 tanks. Outgunned ROK units lacking effective anti-tank weapons fought desperate delaying actions.",
        "Seoul fell on June 28. In response, the UN Security Council—boycotted by the Soviet Union—passed Resolutions 82 and 83 condemning the invasion and authorizing member nations to defend South Korea."
      ],
      nbFacts: [
        { k: "Campaign", v: "UN Defensive (Jun–Sep 1950)" },
        { k: "Opening Date", v: "04:00 KST, 25 June 1950" },
        { k: "UN Response", v: "Resolution 83 passed 27 June" }
      ],
      nbQuote: "“The attack upon Korea makes it plain beyond all doubt that communism has passed beyond subversion.”"
    },
    {
      id: "kw04",
      ref: "FILE KW-004 · COMBAT LOG",
      title: "Battle of Osan (Task Force Smith)",
      shortTitle: "Battle of Osan",
      dateLabel: "5 Jul 1950",
      startDate: "05 JUL 1950", endDate: "05 JUL 1950",
      phases: ["jun1950"], side: "un", major: false, layout: "photo-left",
      lon: 127.07, lat: 37.15, cardPos: [878, 360],
      gallery: ["kw04"],
      film: "thisIsKorea",
      photoCaption: "U.S. Army bazooka team from Task Force Smith near Osan—first U.S. ground engagement of the Korean War.",
      reelBeats: [
        "July 5, 1950: 540 troops of Task Force Smith dig in north of Osan in driving rain.",
        "33 KPA T-34 tanks roll south; obsolete 2.36-inch bazooka rounds fail to pierce armor.",
        "Though overrun after seven hours, the stand buys vital time for Eighth Army buildup."
      ],
      location: "Chukmi-ryong Pass, Osan",
      command: "Lt. Col. Charles B. Smith",
      outcome: "Delayed KPA by 7 hours; heavy loss",
      forcesUn: "Task Force Smith: 540 troops (1st Bn., 21st Inf. Regt. &amp; A Btry., 52nd FA Bn.).",
      forcesComm: "KPA 4th Infantry Division &amp; 107th Tank Regiment (~5,000 troops, 33 T-34 tanks).",
      loggedBy: "24th Inf. Div.", approvedBy: "Eighth Army",
      flags: ["USA", "DPRK"],
      chartStart: 10.1, chartSpan: 0.8,
      prose: [
        "Rushed from occupation duty in Japan, the 540-man Task Force Smith took position north of Osan on July 5, 1950, hoping to slow the North Korean advance.",
        "When 33 KPA T-34 tanks rolled through in driving rain, aging 2.36-inch bazooka rounds bounced off their armor. Though overrun after seven hours with 150 killed or wounded and 30 captured, the battle bought precious time for U.S. reinforcements."
      ],
      nbFacts: [
        { k: "Force Size", v: "540 U.S. troops vs. ~5,000 KPA" },
        { k: "Weather", v: "Heavy summer rain &amp; fog" },
        { k: "Lesson", v: "Exposed severe post-WWII shortfalls" }
      ],
      nbQuote: "“We will hold them here as long as we can—buy time for the rest of the division.”"
    },
    {
      id: "kw05",
      ref: "FILE KW-005 · CAMPAIGN DOSSIER",
      title: "Defense of Taejon &amp; Kum River",
      shortTitle: "Battle of Taejon",
      dateLabel: "14–21 Jul 1950",
      startDate: "14 JUL 1950", endDate: "21 JUL 1950",
      phases: ["jun1950"], side: "comm", major: false, layout: "parchment-left",
      lon: 127.385, lat: 36.35, cardPos: [414, 466],
      gallery: ["kw05"],
      film: "thisIsKorea",
      photoCaption: "Maj. Gen. William F. Dean personally fought enemy tanks with new 3.5-inch bazookas in Taejon’s streets.",
      reelBeats: [
        "July 14–20, 1950: U.S. 24th Division battles house-to-house defending rail hub Taejon.",
        "New 3.5-inch 'Super Bazookas' finally destroy KPA T-34 armor in close combat.",
        "City falls and Gen. Dean is captured—but Eighth Army finishes fortifying Pusan."
      ],
      location: "Taejon, South Korea",
      command: "Maj. Gen. William F. Dean",
      outcome: "City lost; bought time for Pusan",
      forcesUn: "U.S. 24th Infantry Division (19th, 21st &amp; 34th Regts.) &amp; ROK remnants.",
      forcesComm: "KPA 3rd &amp; 4th Infantry Divisions supported by 105th Armored Division.",
      loggedBy: "Col. R.L. Martin", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "DPRK"],
      chartStart: 10.4, chartSpan: 0.8,
      prose: [
        "Struggling to hold the vital road and rail hub of Taejon, the battered U.S. 24th Infantry Division fought house-to-house against two enveloping KPA divisions using new 3.5-inch ‘Super Bazookas’ rushed from the United States.",
        "Although Taejon fell on July 20 and Maj. Gen. Dean was captured, the heroic delay allowed Lt. Gen. Walton Walker to consolidate UN forces inside the southeast Pusan Perimeter."
      ],
      nbFacts: [
        { k: "U.S. Losses", v: "~922 KIA, 228 WIA, 2,400 MIA" },
        { k: "New Weapon", v: "3.5-inch M20 Super Bazooka" },
        { k: "Honor", v: "Medal of Honor awarded to Gen. Dean" }
      ],
      nbQuote: "“We didn’t hold Taejon—but we bought the line at Pusan.”"
    },
    {
      id: "kw06",
      ref: "FILE KW-006 · CAMPAIGN DOSSIER",
      title: "Battle of the Pusan Perimeter",
      shortTitle: "Pusan Perimeter",
      dateLabel: "Aug–Sep 1950",
      startDate: "04 AUG 1950", endDate: "18 SEP 1950",
      phases: ["sep1950"], side: "un", major: true, layout: "parchment-left",
      streamer: "UN DEFENSIVE 1950",
      lon: 128.48, lat: 35.62, cardPos: [926, 480],
      gallery: ["kw06", "gen_pusan"],
      film: "thisIsKorea",
      photoCaption: "U.S. 105mm howitzer firing across the Naktong River line, August 1950, anchoring the Pusan Perimeter.",
      reelBeats: [
        "August 1950: UN &amp; ROK armies squeezed into a 140-mile rectangle around Pusan.",
        "Lt. Gen. Walker shifts mobile 'fire-brigade' reserves along internal rail lines.",
        "Repeated KPA attacks across the Naktong Bulge fail, exhausting North Korea's army."
      ],
      location: "Naktong River &amp; Taegu–Pusan",
      command: "Lt. Gen. Walton Walker",
      outcome: "UN held port; KPA exhausted",
      forcesUn: "U.S. Eighth Army (24th, 25th, 1st Cav., 2nd Divs., 1st Marine Bde.), ROK Army (I &amp; II Corps), UK 27th Bde.",
      forcesComm: "KPA I &amp; II Corps (~98,000 troops, depleted armor, strained supply lines).",
      loggedBy: "Eighth Army G-3", approvedBy: "Gen. D. MacArthur",
      flags: ["USA", "ROK", "UK", "AUS", "UN", "DPRK"],
      chartStart: 11.1, chartSpan: 1.7,
      prose: [
        "By early August 1950, ROK and UN troops were compressed into a 140-mile defensive rectangle around the vital deep-water port of Pusan. Behind the Naktong River, Gen. Walton Walker issued his famous order: ‘There will be no Dunkirk.’",
        "Using internal rail lines and close air support, UN reserves raced from crisis to crisis—blunting the Naktong Bulge, Bowling Alley, and Pohang assaults until KPA offensive strength was shattered."
      ],
      nbFacts: [
        { k: "Perimeter", v: "~230 km (140 mi) arc around Pusan" },
        { k: "UN Strength", v: "140,000+ troops by September" },
        { k: "Strategic Key", v: "Preserved main supply port" }
      ],
      nbQuote: "“Stand or die. If some of us must die, we will die fighting together.” — Lt. Gen. Walton Walker"
    },
    {
      id: "kw07",
      ref: "FILE KW-007 · OPERATION CHROMITE",
      title: "Amphibious Landings at Inchon",
      shortTitle: "Inchon Landing",
      dateLabel: "15 Sep 1950",
      startDate: "15 SEP 1950", endDate: "19 SEP 1950",
      phases: ["sep1950"], side: "un", major: true, layout: "photo-left",
      streamer: "UN OFFENSIVE 1950",
      lon: 126.705, lat: 37.456, cardPos: [380, 366],
      gallery: ["kw07", "gen_inchon"],
      film: "winterWar",
      photoCaption: "U.S. Marines carrying aluminum scaling ladders aboard landing craft off Inchon, September 15, 1950.",
      reelBeats: [
        "September 15, 1950: 261 coalition warships assemble off Inchon’s treacherous mudflats.",
        "Facing 32-foot tides, Marines capture Wolmido Island and scale concrete seawalls.",
        "Kimpo Airfield falls within 48 hours, severing KPA supply lines south to Pusan."
      ],
      location: "Inchon Harbor, Yellow Sea",
      command: "Gen. Douglas MacArthur / Maj. Gen. O.P. Smith",
      outcome: "Decisive UN strategic reversal",
      forcesUn: "U.S. X Corps (1st Marine Div., 7th Inf. Div.), ROK Marine Corps, Joint Task Force 7 (6 nations).",
      forcesComm: "KPA 18th Division garrison &amp; coastal defense artillery (~2,000–6,500 defenders).",
      loggedBy: "X Corps HQ", approvedBy: "CINCPAC",
      flags: ["USA", "ROK", "UK", "CAN", "AUS", "UN", "DPRK"],
      chartStart: 12.4, chartSpan: 0.8,
      prose: [
        "Defying warnings over extreme 32-foot tides and walled harbors, Gen. Douglas MacArthur launched Operation Chromite—an audacious amphibious assault 150 miles behind the North Korean frontline.",
        "U.S. and ROK Marines captured Wolmido Island at dawn, scaled Inchon’s seawalls on the evening high tide, and rapidly cut KPA supply lines back to the Pusan Perimeter."
      ],
      nbFacts: [
        { k: "Tidal Range", v: "Up to 9.8 m (32 ft) mudflats" },
        { k: "Fleet Size", v: "261 ships from 6 nations" },
        { k: "Day 1 Losses", v: "~22 KIA, 196 WIA" }
      ],
      nbQuote: "“The very arguments against Inchon convinced me it was the one place the enemy would never expect.”"
    },
    {
      id: "kw08",
      ref: "FILE KW-008 · URBAN ACTION",
      title: "Second Battle of Seoul",
      shortTitle: "Liberation of Seoul",
      dateLabel: "22–28 Sep 1950",
      startDate: "22 SEP 1950", endDate: "28 SEP 1950",
      phases: ["sep1950"], side: "un", major: false, layout: "parchment-left",
      lon: 126.978, lat: 37.566, cardPos: [430, 198],
      gallery: ["kw08", "gen_seoul"],
      film: "secondSeoul",
      photoCaption: "UN troops firing from a shattered street barricade during bitter block-by-block fighting to retake Seoul.",
      reelBeats: [
        "September 22, 1950: Marines push past the Han River into heavily barricaded Seoul.",
        "House-to-house combat erupts against 20,000 KPA defenders holding sandbag bunkers.",
        "September 27: ROK flag rises over the Capitol as Eighth Army links up from Pusan."
      ],
      location: "Seoul, South Korea",
      command: "Maj. Gen. E. Almond / Kim Chaek",
      outcome: "Seoul liberated; KPA shattered",
      forcesUn: "U.S. 1st Marine Div., 7th Inf. Div., ROK 17th Regt. &amp; ROK Marine Corps.",
      forcesComm: "KPA 18th Div. &amp; 25th Brigade urban garrison (~20,000 troops).",
      loggedBy: "1st Marine Div.", approvedBy: "X Corps",
      flags: ["USA", "ROK", "DPRK"],
      chartStart: 12.7, chartSpan: 0.8,
      prose: [
        "Advancing inland from Inchon, U.S. Marines and ROK troops encountered ferocious barricade-by-barricade defense inside Seoul, where roughly 20,000 North Korean defenders vowed to hold the capital.",
        "After a week of bitter artillery duels and street combat, the South Korean flag rose over the Capitol on September 27, and Eighth Army linked up from Pusan."
      ],
      nbFacts: [
        { k: "Defense", v: "~20,000 KPA urban garrison" },
        { k: "Damage", v: "Severe devastation across capital" },
        { k: "Link-Up", v: "X Corps met Eighth Army 26 Sep" }
      ],
      nbQuote: "“City streets were lined with barbed wire, sandbags, and smoke—every intersection contested.”"
    },
    {
      id: "kw09",
      ref: "FILE KW-009 · CAMPAIGN DOSSIER",
      title: "Capture of Pyongyang",
      shortTitle: "Fall of Pyongyang",
      dateLabel: "19 Oct 1950",
      startDate: "07 OCT 1950", endDate: "25 OCT 1950",
      phases: ["nov1950"], side: "un", major: false, layout: "parchment-left",
      streamer: "UN OFFENSIVE 1950",
      lon: 125.762, lat: 39.039, cardPos: [380, 344],
      gallery: ["kw09"],
      film: "winterWar",
      photoCaption: "Soldiers of the U.S. 1st Cavalry Division fighting past KPA defenders inside Pyongyang, October 1950.",
      reelBeats: [
        "October 7, 1950: UN forces cross the 38th parallel under UN Resolution 376.",
        "October 19: ROK 1st Division &amp; U.S. 1st Cavalry enter the North Korean capital.",
        "October 25: First Chinese PVA prisoners are captured—a warning overlooked at HQ."
      ],
      location: "Pyongyang, North Korea",
      command: "Lt. Gen. Walton Walker / Maj. Gen. Paik Sun-yup",
      outcome: "DPRK capital seized; pursuit north",
      forcesUn: "U.S. I Corps (1st Cav., 24th Inf. Divs.), ROK 1st Inf. Div., British 27th Cwlth. Bde.",
      forcesComm: "KPA retreating remnants (~100,000 disorganized troops); secret PVA entry begins.",
      loggedBy: "1st Cav. Div.", approvedBy: "UNC HQ",
      flags: ["USA", "ROK", "UK", "AUS", "UN", "DPRK"],
      chartStart: 13.2, chartSpan: 0.9,
      prose: [
        "Authorized by UN General Assembly Resolution 376 to unify Korea, Eighth Army crossed the 38th parallel on October 7. The ROK 1st Division under Brig. Gen. Paik Sun-yup and U.S. 1st Cavalry entered Pyongyang on October 19.",
        "Optimism swept UN headquarters—many commanders predicted troops would be home by Christmas—even as Chinese divisions secretly crossed the Yalu at night."
      ],
      nbFacts: [
        { k: "Date Seized", v: "19 October 1950" },
        { k: "First In", v: "ROK 1st Div. &amp; U.S. 1st Cav." },
        { k: "Warning", v: "First Chinese POWs taken 25 Oct" }
      ],
      nbQuote: "“The war seemed won—yet invisible armies were gathering in the northern hills.”"
    },
    {
      id: "kw22",
      ref: "FILE KW-022 · NAVAL OPERATION",
      title: "Wonsan Landing &amp; East Coast Drive",
      shortTitle: "Wonsan Landing",
      dateLabel: "Oct 1950",
      startDate: "10 OCT 1950", endDate: "28 OCT 1950",
      phases: ["nov1950"], side: "un", major: false, layout: "photo-left",
      lon: 127.44, lat: 39.15, cardPos: [906, 318],
      gallery: ["kw22"],
      film: "winterWar",
      photoCaption: "Battleship USS Missouri (BB-63), whose 16-inch guns provided heavy offshore bombardment along Korea’s east coast.",
      reelBeats: [
        "October 1950: U.S. X Corps sails around the peninsula to assault the port of Wonsan.",
        "Over 2,000 Soviet-made naval mines delay the fleet for days ('Operation Yo-Yo').",
        "ROK I Corps races up the coast and takes Wonsan overland before Marines wade ashore."
      ],
      location: "Wonsan Harbor, East Sea",
      command: "Rear Adm. A. Struble / Maj. Gen. E. Almond",
      outcome: "Key east-coast logistics hub secured",
      forcesUn: "U.S. X Corps (1st Marine Div., 7th Inf. Div.), ROK I Corps, U.S. Navy Task Force 77.",
      forcesComm: "KPA eastern coastal remnants &amp; Soviet-advised naval minefield defenses.",
      loggedBy: "TF 77 Log", approvedBy: "CINCPAC",
      flags: ["USA", "ROK", "UN", "DPRK", "USSR"],
      chartStart: 13.7, chartSpan: 0.9,
      prose: [
        "To maintain eastern momentum, MacArthur ordered X Corps to sail from Inchon around the peninsula for an amphibious landing at Wonsan. Heavy minefields laid with Soviet technical aid stalled the armada offshore—earning Marines' sarcastic nickname ‘Operation Yo-Yo.’",
        "Before minesweepers cleared the harbor on October 26, fast-moving ROK I Corps troops captured Wonsan overland. Bob Hope famously entertained troops on stage before X Corps even landed."
      ],
      nbFacts: [
        { k: "Obstacle", v: "2,000+ naval mines in harbor" },
        { k: "Captured By", v: "ROK I Corps overland (10 Oct)" },
        { k: "Fleet Support", v: "USS Missouri &amp; Task Force 77" }
      ],
      nbQuote: "“We have lost control of the seas to a nation without a navy.” — Adm. Forrest Sherman"
    },
    {
      id: "kw11",
      ref: "FILE KW-011 · SECOND PHASE OFFENSIVE",
      title: "Battle of Chongchon River &amp; Kunuri",
      shortTitle: "Chongchon River",
      dateLabel: "25 Nov–2 Dec 1950",
      startDate: "25 NOV 1950", endDate: "02 DEC 1950",
      phases: ["nov1950"], side: "comm", major: false, layout: "parchment-left",
      lon: 125.81, lat: 39.67, cardPos: [364, 174],
      gallery: ["kw11"],
      film: "turkishBrigade",
      photoCaption: "U.S. Eighth Army artillery support during the brutal November 1950 retreat along the Chongchon River.",
      reelBeats: [
        "November 25, 1950: Chinese Marshal Peng Dehuai launches a massive night offensive.",
        "Turkish Brigade fights a legendary rearguard stand at Wawon and Kunuri.",
        "Eighth Army executes the longest retreat in U.S. military history back to 38°N."
      ],
      location: "Chongchon Valley &amp; Kunuri",
      command: "Marshal Peng Dehuai / Gen. W. Walker",
      outcome: "UN forced into 200-mile retreat",
      forcesUn: "U.S. Eighth Army (2nd, 24th, 25th, 1st Cav.), ROK II Corps, Turkish Brigade, UK 27th Bde.",
      forcesComm: "Chinese People’s Volunteer Army (PVA) 13th Army Group (~230,000 troops).",
      loggedBy: "Eighth Army G-2", approvedBy: "UNC HQ",
      flags: ["PRC", "DPRK", "USA", "ROK", "TUR", "UN"],
      chartStart: 14.7, chartSpan: 0.8,
      prose: [
        "Chinese commander Marshal Peng Dehuai shattered UN optimism by attacking the exposed right flank of U.S. Eighth Army along the Chongchon River with masterfully camouflaged night infantry maneuvers.",
        "Turkish Brigade troops fought a famous rear-guard action at Kunuri as Eighth Army disengaged and pulled nearly 200 miles back toward the 38th parallel."
      ],
      nbFacts: [
        { k: "Command", v: "PVA 13th Army under Peng Dehuai" },
        { k: "Tactics", v: "Night infiltration, bugle signals" },
        { k: "Impact", v: "Ended UN hope of quick unification" }
      ],
      nbQuote: "“An entirely new war” — Gen. Douglas MacArthur cabling Washington, 28 Nov 1950."
    },
    {
      id: "kw10",
      ref: "FILE KW-010 · WINTER CAMPAIGN",
      title: "Battle of the Chosin Reservoir",
      shortTitle: "Chosin Reservoir",
      dateLabel: "Nov–Dec 1950",
      startDate: "27 NOV 1950", endDate: "13 DEC 1950",
      phases: ["nov1950"], side: "comm", major: true, layout: "photo-left",
      streamer: "CCF INTERVENTION 1950–51",
      lon: 127.20, lat: 40.50, cardPos: [894, 186],
      gallery: ["kw10", "gen_chosin"],
      film: "chosinHungnam",
      photoCaption: "Historic Treadway bridge spanning the blasted gap at Funchilin Pass during the Chosin breakout, December 1950.",
      reelBeats: [
        "November 27, 1950: 120,000 PVA soldiers encircle X Corps in -30°F mountain cold.",
        "Marines, Army Task Force Faith &amp; Royal Marines fight south through frozen passes.",
        "Air-dropped Treadway steel spans bridge Funchilin Pass, saving vehicles and wounded."
      ],
      location: "Chosin (Changjin) Reservoir",
      command: "Maj. Gen. O.P. Smith / Song Shilun",
      outcome: "UN broke encirclement to Hungnam",
      forcesUn: "U.S. X Corps (~30,000): 1st Marine Div., 7th Inf. Div. (TF Faith), UK 41 Commando, ROK detachments.",
      forcesComm: "Chinese PVA 9th Army Group (~120,000 troops, 12 divisions) battling severe frostbite.",
      loggedBy: "1st Marine Div.", approvedBy: "X Corps",
      flags: ["USA", "UK", "ROK", "UN", "PRC"],
      chartStart: 14.8, chartSpan: 1.0,
      prose: [
        "In late November 1950, China’s 9th Army Group surrounded 30,000 troops of U.S. X Corps around the frozen Chosin Reservoir in temperatures plunging to -30°F (-34°C).",
        "Over 17 harrowing days, U.S. Marines, Army Task Force Faith, and Royal Marine Commandos broke roadblock after roadblock, crossed Funchilin Pass on an airdropped steel bridge, and reached the coast—bringing out their dead, wounded, and equipment."
      ],
      nbFacts: [
        { k: "Temperature", v: "Down to -34°C (-30°F)" },
        { k: "Odds", v: "~30,000 UN vs. ~120,000 PVA" },
        { k: "Key Feat", v: "Airdropped Treadway bridge at Pass" }
      ],
      nbQuote: "“Retreat, hell! We’re just attacking in another direction.” — Attr. Maj. Gen. O.P. Smith"
    },
    {
      id: "kw12",
      ref: "FILE KW-012 · MARITIME OPERATION",
      title: "Evacuation of Hungnam",
      shortTitle: "Hungnam Evacuation",
      dateLabel: "10–24 Dec 1950",
      startDate: "10 DEC 1950", endDate: "24 DEC 1950",
      phases: ["jan1951"], side: "un", major: true, layout: "parchment-left",
      streamer: "CCF INTERVENTION 1950–51",
      lon: 127.62, lat: 39.83, cardPos: [894, 240],
      gallery: ["kw12"],
      film: "chosinHungnam",
      photoCaption: "USS Begor (APD-127) off Hungnam on December 24, 1950, as port demolition clouds rise behind the final evacuees.",
      reelBeats: [
        "December 10, 1950: 193 UN naval vessels form a ring around the besieged port of Hungnam.",
        "SS Meredith Victory loads 14,000 Korean refugees onto a cargo ship built for 12 passengers.",
        "December 24: Port destroyed after lifting 105,000 troops and 98,000 civilians to safety."
      ],
      location: "Hungnam Port, East Sea",
      command: "Rear Adm. James H. Doyle",
      outcome: "Historic humanitarian &amp; military lift",
      forcesUn: "U.S. Navy Task Force 90 (193 ships), X Corps rearguard, U.S. 3rd Inf. Div., ROK I Corps.",
      forcesComm: "Chinese PVA 9th Army Group closing on the shrinking harbor perimeter.",
      loggedBy: "TF 90 Flag", approvedBy: "X Corps",
      flags: ["USA", "ROK", "UN", "PRC"],
      chartStart: 15.3, chartSpan: 0.85,
      prose: [
        "Shielded by relentless naval gunfire and carrier air cover, 193 ships extracted X Corps from the encircled port of Hungnam before Chinese forces could breach the shrinking perimeter.",
        "In one of history’s greatest humanitarian rescues, commanders also evacuated 98,000 Korean refugees—including 14,000 packed aboard SS Meredith Victory with zero loss of life—before demolishing the harbor on Christmas Eve."
      ],
      nbFacts: [
        { k: "Evacuated", v: "105,000 troops · 98,000 refugees" },
        { k: "Cargo", v: "17,500 vehicles · 350,000 tons" },
        { k: "Notable Ship", v: "SS Meredith Victory (14,000 souls)" }
      ],
      nbQuote: "“Not a single soldier or civilian left on the beach—truly a Christmas miracle.”"
    },

    /* --- 1951 (6 EVENTS) --- */
    {
      id: "kw13",
      ref: "FILE KW-013 · WINTER ACTION",
      title: "Third Battle of Seoul &amp; Chipyong-ni",
      shortTitle: "Fall of Seoul &amp; Chipyong",
      dateLabel: "Jan–Feb 1951",
      startDate: "01 JAN 1951", endDate: "15 FEB 1951",
      phases: ["jan1951"], side: "comm", major: false, layout: "photo-left",
      lon: 127.00, lat: 37.55, cardPos: [400, 344],
      gallery: ["kw13"],
      film: "chineseEnter",
      photoCaption: "UN machine-gunners holding snow-dusted ridge lines during the decisive February 1951 defense of Chipyong-ni.",
      reelBeats: [
        "January 4, 1951: PVA &amp; KPA troops recapture Seoul during the bitter Third Phase Offensive.",
        "Lt. Gen. Matthew Ridgway revives Eighth Army morale and stops retreating.",
        "February 13–15: U.S. 23rd RCT &amp; French Battalion break four Chinese divisions at Chipyong-ni."
      ],
      location: "Seoul &amp; Chipyong-ni",
      command: "Lt. Gen. Matthew B. Ridgway / Col. Paul Freeman",
      outcome: "Chinese momentum finally halted",
      forcesUn: "U.S. 23rd Regimental Combat Team, French Battalion (Monclar), Eighth Army relief column.",
      forcesComm: "Four PVA divisions (~25,000 troops) encircling Chipyong-ni; KPA units near Seoul.",
      loggedBy: "23rd Inf. Regt.", approvedBy: "Eighth Army",
      flags: ["USA", "FRA", "ROK", "PRC", "DPRK"],
      chartStart: 16.0, chartSpan: 1.6,
      prose: [
        "Following the death of Gen. Walker, Lt. Gen. Matthew B. Ridgway revived Eighth Army’s morale despite evacuating Seoul a second time on January 4, 1951.",
        "In February, the U.S. 23rd Regimental Combat Team and attached French Battalion formed a tight 360-degree perimeter at Chipyong-ni, repelling four Chinese divisions under heavy artillery and air supply—the war’s psychological turning point."
      ],
      nbFacts: [
        { k: "Turning Point", v: "Chipyong-ni (13–15 Feb 1951)" },
        { k: "Allied Defense", v: "U.S. 23rd RCT + French Battalion" },
        { k: "Leadership", v: "Ridgway took command Dec 26" }
      ],
      nbQuote: "“The Chinese soldier is not superhuman; stand fast in perimeter and firepower will win.”"
    },
    {
      id: "kw23",
      ref: "FILE KW-023 · COMMAND &amp; OFFENSIVE",
      title: "Operation Ripper &amp; Relief of MacArthur",
      shortTitle: "Op. Ripper &amp; MacArthur",
      dateLabel: "Mar–Apr 1951",
      startDate: "07 MAR 1951", endDate: "11 APR 1951",
      phases: ["1951"], side: "un", major: true, layout: "parchment-left",
      streamer: "1ST UN COUNTEROFFENSIVE",
      lon: 127.73, lat: 37.88, cardPos: [918, 200],
      gallery: ["kw23"],
      film: "chineseEnter",
      photoCaption: "President Harry S. Truman and Gen. Douglas MacArthur meeting at Wake Island prior to their 1951 policy rift.",
      reelBeats: [
        "March 1951: Operation Ripper drives Communist forces north and liberates Seoul a final time.",
        "UN armies push back across the 38th parallel toward Line Kansas.",
        "April 11, 1951: President Truman relieves MacArthur over widening the war into China."
      ],
      location: "Seoul–Chunchon &amp; Washington",
      command: "Pres. H.S. Truman / Gen. M. Ridgway",
      outcome: "Seoul held permanently; limited-war policy",
      forcesUn: "U.S. Eighth Army (I, IX &amp; X Corps), ROK I &amp; III Corps; UN civil-military command shift.",
      forcesComm: "PVA &amp; KPA forces conducting elastic defense withdrawing north of the Han River.",
      loggedBy: "UNC Command", approvedBy: "White House",
      flags: ["USA", "ROK", "UK", "CAN", "UN", "PRC"],
      chartStart: 18.2, chartSpan: 1.2,
      prose: [
        "Operation Ripper launched on March 7, 1951, liberating Seoul for the fourth and final time and pushing Communist armies back across the 38th parallel toward Line Kansas.",
        "Weeks later, on April 11, President Harry S. Truman relieved Gen. Douglas MacArthur of command after public disagreements over bombing Manchuria and expanding the war—reaffirming civilian control over the military and naming Gen. Ridgway as UN commander."
      ],
      nbFacts: [
        { k: "Seoul Retaken", v: "14 March 1951 (4th &amp; final time)" },
        { k: "Key Moment", v: "MacArthur relieved 11 April 1951" },
        { k: "Policy", v: "Limited war vs. wider China war" }
      ],
      nbQuote: "“Old soldiers never die; they just fade away.” — Gen. Douglas MacArthur, April 1951"
    },
    {
      id: "kw14",
      ref: "FILE KW-014 · COMMONWEALTH ACTION",
      title: "Battles of Imjin River &amp; Kapyong",
      shortTitle: "Imjin River &amp; Kapyong",
      dateLabel: "22–25 Apr 1951",
      startDate: "22 APR 1951", endDate: "25 APR 1951",
      phases: ["1951"], side: "un", major: true, layout: "photo-left",
      streamer: "CCF SPRING OFFENSIVE 1951",
      lon: 126.92, lat: 37.96, cardPos: [386, 224],
      gallery: ["kw14"],
      film: "chineseEnter",
      photoCaption: "U.S. Sherman tank advancing beside 3rd Battalion, Royal Australian Regiment positions during the Kapyong valley battle.",
      reelBeats: [
        "April 22, 1951: 250,000 Chinese soldiers launch the Spring Offensive aimed at Seoul.",
        "British 'Glorious Glosters' hold Hill 235 above the Imjin River for three days surrounded.",
        "Australian, Canadian &amp; New Zealand battalions halt a full PVA division at Kapyong."
      ],
      location: "Imjin River &amp; Kapyong Valley",
      command: "Brig. T. Brodie / Lt. Col. J. Carne",
      outcome: "Seoul saved; heavy PVA losses",
      forcesUn: "British 29th Bde. (Glosters), 3 RAR (Australia), 2 PPCLI (Canada), NZ artillery, U.S. 72nd Tank Bn.",
      forcesComm: "PVA 63rd Army (~27,000 vs. Imjin) &amp; 118th Division (~10,000 vs. Kapyong).",
      loggedBy: "29th Ind. Bde.", approvedBy: "1st Cwlth. Div.",
      flags: ["UK", "CAN", "AUS", "USA", "ROK", "PRC"],
      chartStart: 19.6, chartSpan: 0.85,
      prose: [
        "When 250,000 Chinese soldiers surged south in April 1951, the British 29th Brigade held the Imjin River. The 1st Battalion, Gloucestershire Regiment (‘The Glorious Glosters’) fought surrounded on Hill 235 for three days until ammunition ran dry.",
        "Forty miles east at Kapyong, Australian, Canadian, and New Zealand troops stalled an entire Chinese division, earning Presidential Unit Citations and denying Beijing a third capture of Seoul."
      ],
      nbFacts: [
        { k: "Glosters Stand", v: "650 men held off ~10,000 PVA" },
        { k: "Kapyong Valley", v: "3 RAR (AUS) &amp; 2 PPCLI (CAN)" },
        { k: "Result", v: "Fifth Phase Offensive broken" }
      ],
      nbQuote: "“No finer stand was made by any regiment in the long history of the British Army.”"
    },
    {
      id: "kw24",
      ref: "FILE KW-024 · ARTILLERY &amp; ARMOR",
      title: "Battle of the Soyang River &amp; Line Kansas",
      shortTitle: "Soyang River Counter",
      dateLabel: "May 1951",
      startDate: "16 MAY 1951", endDate: "22 MAY 1951",
      phases: ["1951"], side: "un", major: false, layout: "parchment-left",
      lon: 128.05, lat: 38.05, cardPos: [924, 434],
      gallery: ["kw24"],
      film: "chineseEnter",
      photoCaption: "U.S. self-propelled 155mm howitzers unleashing massive fire support north of Seoul, May 1951.",
      reelBeats: [
        "May 16, 1951: Second wave of the Chinese Spring Offensive hits the eastern Soyang sector.",
        "Gen. James Van Fleet orders unprecedented 'Van Fleet Day of Fire' artillery barrages.",
        "UN counterattack drives back across the 38th parallel and permanently anchors Line Kansas."
      ],
      location: "Soyang River, Eastern Front",
      command: "Gen. James Van Fleet",
      outcome: "Line Kansas secured; stalemate begins",
      forcesUn: "U.S. X Corps (2nd &amp; 3rd Divs., 1st Marine Div.), ROK I &amp; III Corps, massive artillery pool.",
      forcesComm: "PVA 3rd &amp; 9th Army Groups and KPA V Corps (~175,000 troops).",
      loggedBy: "X Corps Arty.", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "NLD", "FRA", "PRC", "DPRK"],
      chartStart: 20.5, chartSpan: 0.9,
      prose: [
        "In May 1951, Chinese and North Korean armies launched the second wave of their Spring Offensive against the eastern Soyang River sector. Gen. James Van Fleet responded with staggering artillery fire—firing five times standard WWII ammunition loads.",
        "Broken by firepower, Communist forces withdrew north while UN divisions advanced back across the 38th parallel to build the fortified trench system known as Line Kansas."
      ],
      nbFacts: [
        { k: "Doctrine", v: "“Van Fleet Day of Fire” artillery" },
        { k: "Outcome", v: "End of rapid mobile war phase" },
        { k: "Line Secured", v: "Kansas–Wyoming trenchline" }
      ],
      nbQuote: "“We must expend steel and shells to save the lives of our men.” — Gen. James Van Fleet"
    },
    {
      id: "kw16",
      ref: "FILE KW-016 · TRUCE LOG",
      title: "Armistice Talks Open at Kaesong &amp; Panmunjom",
      shortTitle: "Panmunjom Truce Talks",
      dateLabel: "Jul–Oct 1951",
      startDate: "10 JUL 1951", endDate: "25 OCT 1951",
      phases: ["1951", "1952"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 126.678, lat: 37.956, cardPos: [380, 444],
      gallery: ["kw16"],
      film: "windUp",
      photoCaption: "Rear Adm. John C. Daniel briefing war correspondents outside the truce negotiations zone at Panmunjom.",
      reelBeats: [
        "July 10, 1951: First ceasefire talks convene inside contested territory at Kaesong.",
        "October 1951: Talks shift to wooden huts in neutral no-man’s-land at Panmunjom.",
        "Deadlock over voluntary POW repatriation stalls the ceasefire for 18 bloody months."
      ],
      location: "Kaesong &amp; Panmunjom",
      command: "Vice Adm. C. Turner Joy / Gen. Nam Il",
      outcome: "Stalled on voluntary POW return",
      forcesUn: "United Nations Command truce delegation (led by U.S. &amp; ROK representatives).",
      forcesComm: "Combined KPA &amp; Chinese PVA delegation led by Gen. Nam Il.",
      loggedBy: "UNC Truce Del.", approvedBy: "Washington",
      flags: ["UN", "USA", "ROK", "PRC", "DPRK"],
      chartStart: 22.3, chartSpan: 4.5,
      prose: [
        "Initial ceasefire talks opened on July 10, 1951, at Kaesong before relocating in October to wooden huts at Panmunjom in no-man’s-land.",
        "Although negotiators quickly agreed to a demarcation line along the front, talks deadlocked for over 18 months on one bitter issue: the UN insisted on voluntary repatriation of prisoners of war."
      ],
      nbFacts: [
        { k: "Total Meetings", v: "575 negotiation sessions" },
        { k: "Core Deadlock", v: "Voluntary vs. forced POW return" },
        { k: "Location", v: "Joint Security Area, Panmunjom" }
      ],
      nbQuote: "“Two years of talking while men continued to fight and die over individual hills.”"
    },
    {
      id: "kw15",
      ref: "FILE KW-015 · ATTRITION DOSSIER",
      title: "Battles of Bloody &amp; Heartbreak Ridge",
      shortTitle: "Heartbreak Ridge",
      dateLabel: "Aug–Oct 1951",
      startDate: "18 AUG 1951", endDate: "15 OCT 1951",
      phases: ["1951"], side: "un", major: true, layout: "photo-left",
      streamer: "UN SUMMER-FALL 1951",
      lon: 128.00, lat: 38.30, cardPos: [922, 316],
      gallery: ["kw15"],
      film: "thisIsKorea",
      photoCaption: "Barren shell-scarred ridges north of the Punchbowl valley during the grueling autumn 1951 offensive.",
      reelBeats: [
        "August 1951: UN launches limited ridge offensives to straighten the eastern front.",
        "U.S. 2nd Infantry Division &amp; French Battalion assault bunker-lined razorback crests.",
        "Over 400,000 artillery shells reshape the hills before the ridges fall on October 15."
      ],
      location: "Punchbowl Sector, North Korea",
      command: "Gen. J. Van Fleet / U.S. 2nd Inf. Div.",
      outcome: "Ridges taken at immense cost",
      forcesUn: "U.S. 2nd Infantry Div., French Battalion, ROK 5th &amp; 7th Divs., Dutch attachment.",
      forcesComm: "KPA II &amp; V Corps deeply entrenched in timber-and-rock hillside bunkers.",
      loggedBy: "2nd Inf. Div.", approvedBy: "X Corps",
      flags: ["USA", "FRA", "ROK", "NLD", "DPRK", "PRC"],
      chartStart: 23.5, chartSpan: 2.1,
      prose: [
        "As early armistice talks faltered, UN forces launched limited offensives around the ‘Punchbowl’ valley. Following Bloody Ridge, the U.S. 2nd Infantry Division and French Battalion assaulted the neighboring seven-mile crest dubbed Heartbreak Ridge.",
        "Fighting uphill through mines and rain, infantrymen suffered more than 3,700 UN casualties—and inflicted an estimated 25,000 Communist losses—before capturing the crests on October 15."
      ],
      nbFacts: [
        { k: "Terrain", v: "Steep razorback hills (851–931 m)" },
        { k: "Artillery", v: "Over 400,000 shells fired" },
        { k: "Cost", v: "3,700+ UN · ~25,000 KPA/PVA" }
      ],
      nbQuote: "“One look at the blackened slopes told why the correspondents named it Heartbreak.”"
    },

    /* --- 1952 (4 EVENTS) --- */
    {
      id: "kw25",
      ref: "FILE KW-025 · AERIAL WARFARE",
      title: "MiG Alley &amp; the Jet Air War",
      shortTitle: "MiG Alley Air War",
      dateLabel: "1951–1952",
      startDate: "01 NOV 1951", endDate: "31 DEC 1952",
      phases: ["1952"], side: "un", major: true, layout: "photo-left",
      streamer: "KOREA AIR CAMPAIGN",
      lon: 124.85, lat: 40.15, cardPos: [380, 198],
      gallery: ["kw25"],
      film: "airForceStory",
      photoCaption: "U.S. Air Force F-86 Sabre jet fighters soaring into ‘MiG Alley’ near the Yalu River in the world’s first jet-vs-jet air war.",
      reelBeats: [
        "Late 1950–1952: First large-scale jet dogfights in history unfold over northwest Korea.",
        "Soviet-piloted MiG-15s clash daily with USAF, RAAF &amp; Allied F-86 Sabres near the Yalu.",
        "UN air superiority shields ground troops and disrupts Communist rail supply lines."
      ],
      location: "NW Korea along the Yalu River",
      command: "Lt. Gen. O.P. Weyland / Maj. Gen. G. Lobov",
      outcome: "UN retained air superiority",
      forcesUn: "USAF 4th &amp; 51st Fighter-Interceptor Wings (F-86 Sabre), RAAF No. 77 Sq., South African AF.",
      forcesComm: "Soviet 64th Fighter Aviation Corps (MiG-15, disguised pilots), Chinese PLAAF &amp; KPAF.",
      loggedBy: "5th Air Force", approvedBy: "FEAF HQ",
      flags: ["USA", "AUS", "UK", "USSR", "PRC", "DPRK"],
      chartStart: 27.0, chartSpan: 11.0,
      prose: [
        "Over northwestern Korea near the Yalu River—nicknamed ‘MiG Alley’—history’s first large-scale jet-versus-jet dogfights raged from late 1950 through 1953. Swept-wing U.S. F-86 Sabres faced agile Soviet-designed MiG-15s secretly flown by veteran Soviet, Chinese, and North Korean pilots.",
        "Although nuclear escalation remained taboo, UN air dominance kept bombers flying and prevented Communist air power from threatening Eighth Army frontlines."
      ],
      nbFacts: [
        { k: "Aircraft", v: "F-86 Sabre vs. MiG-15" },
        { k: "Secret Force", v: "Soviet 64th Aviation Corps" },
        { k: "Altitude", v: "30,000–45,000 ft dogfights" }
      ],
      nbQuote: "“Down the Yalu stretched thin white contrails—jets screaming at the edge of sound.”"
    },
    {
      id: "kw18",
      ref: "FILE KW-018 · POW CRISIS",
      title: "Koje-do POW Camp Uprising",
      shortTitle: "Koje-do POW Crisis",
      dateLabel: "May–Jun 1952",
      startDate: "07 MAY 1952", endDate: "10 JUN 1952",
      phases: ["1952"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 128.62, lat: 34.88, cardPos: [924, 526],
      gallery: ["kw18"],
      film: "windUp",
      photoCaption: "Barbed-wire enclosures holding captured Chinese and North Korean prisoners of war in southern Korea, 1952.",
      reelBeats: [
        "May 1952: Riots shake overcrowded UN POW compounds on Koje-do Island.",
        "Inmates briefly seize camp commandant Brig. Gen. Francis Dodd for 78 hours.",
        "Brig. Gen. Boatner separates pro- and anti-Communist prisoners to restore order."
      ],
      location: "Koje-do Island, South Korea",
      command: "Brig. Gen. Haydon Boatner",
      outcome: "Compounds segregated &amp; secured",
      forcesUn: "U.S., ROK, British, Canadian &amp; Greek guard battalions under UN POW Command.",
      forcesComm: "130,000+ detained KPA &amp; PVA prisoners divided by fierce ideological loyalties.",
      loggedBy: "UNC POW Cmd.", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "UK", "CAN", "PRC", "DPRK"],
      chartStart: 32.2, chartSpan: 1.3,
      prose: [
        "Overcrowded UN prisoner-of-war camps on Koje-do Island became an ideological battleground in 1952. In May, hardline inmates briefly captured the American camp commandant, Brig. Gen. Francis Dodd, triggering worldwide headlines.",
        "Brig. Gen. Haydon Boatner broke up huge compounds into smaller enclosures separating pro-repatriation and anti-Communist prisoners before truce negotiations resumed."
      ],
      nbFacts: [
        { k: "Camp Size", v: "130,000+ KPA &amp; PVA POWs" },
        { k: "Crisis", v: "Gen. Dodd held 78 hrs (May 1952)" },
        { k: "Outcome", v: "Voluntary screening adopted" }
      ],
      nbQuote: "“The fight over the prisoners shaped the very last chapter of the war.”"
    },
    {
      id: "kw17",
      ref: "FILE KW-017 · OUTPOST WARFARE",
      title: "Triangle Hill &amp; White Horse Hill",
      shortTitle: "Triangle &amp; White Horse",
      dateLabel: "Oct–Nov 1952",
      startDate: "06 OCT 1952", endDate: "25 NOV 1952",
      phases: ["1952"], side: "comm", major: false, layout: "photo-left",
      lon: 127.32, lat: 38.34, cardPos: [924, 338],
      gallery: ["kw17"],
      film: "thisIsKorea",
      photoCaption: "Trench warfare along the central Iron Triangle during the ferocious autumn 1952 battle for Triangle Hill.",
      reelBeats: [
        "October 1952: ROK 9th Division holds White Horse Hill as it changes hands 24 times.",
        "Operation Showdown erupts over Triangle Hill—42 days of relentless artillery.",
        "Nearly 2 million shells fired for less than two square kilometers of battered rock."
      ],
      location: "Iron Triangle, Central Front",
      command: "Gen. Mark Clark / Qin Jiwei",
      outcome: "Static front largely unchanged",
      forcesUn: "U.S. 7th Inf. Div., ROK 2nd &amp; 9th Divs., Colombian &amp; Ethiopian battalions.",
      forcesComm: "Chinese PVA 15th &amp; 12th Corps fortified in deep subterranean rock tunnels.",
      loggedBy: "IX Corps", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "COL", "ETH", "PRC"],
      chartStart: 37.2, chartSpan: 1.8,
      prose: [
        "During October–November 1952, fighting along the central front reached WWI-scale intensity. At White Horse Hill, the ROK 9th Division fought heroically for ten days as the crest changed hands 24 times.",
        "Days later, Operation Showdown erupted over Triangle Hill (Shangganling), a 42-day slugfest in which artillery stripped feet of rock off the mountaintop for less than two square kilometers of ground."
      ],
      nbFacts: [
        { k: "Hill Shifts", v: "White Horse changed hands 24×" },
        { k: "Duration", v: "42 days of artillery &amp; tunnels" },
        { k: "Artillery", v: "~1.9M shells fired (both sides)" }
      ],
      nbQuote: "“The hill changed shape under the guns—only dust, wire, and deep bunkers remained.”"
    },
    {
      id: "kw26",
      ref: "FILE KW-026 · TRENCH DEFENSE",
      title: "Battle of Old Baldy &amp; The Hook",
      shortTitle: "Old Baldy &amp; The Hook",
      dateLabel: "1952–1953",
      startDate: "26 JUN 1952", endDate: "29 MAY 1953",
      phases: ["1952", "1953"], side: "un", major: false, layout: "parchment-left",
      lon: 126.98, lat: 38.22, cardPos: [380, 326],
      gallery: ["kw26"],
      film: "windUp",
      photoCaption: "Armored utility vehicle supporting entrenched UN infantry along the shattered ridgelines of western Korea, September 1952.",
      reelBeats: [
        "1952–1953: Outpost hills protecting Seoul become bloody magnets for night assaults.",
        "British Black Watch, U.S. 7th Div. &amp; Colombian troops trade Old Baldy five times.",
        "At The Hook, Commonwealth defenders turn back waves of Chinese infantry attacks."
      ],
      location: "Chorwon &amp; Imjin Sector",
      command: "1st Cwlth. Div. / U.S. 2nd &amp; 7th Divs.",
      outcome: "Key Seoul approaches held firm",
      forcesUn: "British Black Watch &amp; Duke of Wellington’s Regt., U.S. 2nd/7th Divs., Colombian Bn.",
      forcesComm: "Chinese PVA 39th &amp; 46th Armies launching nocturnal trench raids.",
      loggedBy: "1st Cwlth. Div.", approvedBy: "I Corps",
      flags: ["UK", "USA", "COL", "CAN", "PRC"],
      chartStart: 35.0, chartSpan: 7.5,
      prose: [
        "Overlapping late 1952 and spring 1953, UN units battled repeatedly to guard the western approaches to Seoul at Old Baldy (Hill 266) and The Hook—crescent-shaped ridges blasted bare by artillery.",
        "Colombian, U.S., and British Commonwealth soldiers—including the legendary Black Watch—fought hand-to-hand in pitch-black trenches to preserve the main defensive belt."
      ],
      nbFacts: [
        { k: "Old Baldy", v: "5 major battles (1952–1953)" },
        { k: "The Hook", v: "Held by British &amp; U.S. Marines" },
        { k: "Coalition", v: "U.S., UK, Canada &amp; Colombia" }
      ],
      nbQuote: "“Every ridge became a fortress of mud, sandbags, and sleepless night watches.”"
    },

    /* --- 1953 (3 EVENTS) --- */
    {
      id: "kw27",
      ref: "FILE KW-027 · REPATRIATION LOG",
      title: "Operation Little Switch &amp; Big Switch",
      shortTitle: "POW Exchanges",
      dateLabel: "Apr–Sep 1953",
      startDate: "20 APR 1953", endDate: "06 SEP 1953",
      phases: ["1953"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 126.78, lat: 37.86, cardPos: [380, 444],
      gallery: ["kw27"],
      film: "windUp",
      photoCaption: "Brigadier John Wilton welcoming newly released Australian prisoners of war returning during 1953 exchanges.",
      reelBeats: [
        "April 1953: Operation Little Switch exchanges sick and wounded prisoners first.",
        "The breakthrough clears the final diplomatic roadblock to signing the armistice.",
        "August–September 1953: Big Switch repatriates 88,000+ prisoners across both sides."
      ],
      location: "Freedom Village, Munsan-ni",
      command: "UN Repatriation Commission / Neutral Nations",
      outcome: "Tens of thousands returned home",
      forcesUn: "UN Command medical teams, Red Cross observers &amp; returning Allied POWs.",
      forcesComm: "KPA/PVA exchange officers &amp; repatriated North Korean/Chinese prisoners.",
      loggedBy: "UNC Medical", approvedBy: "Neutral Comm.",
      flags: ["UN", "USA", "ROK", "AUS", "UK", "PRC", "DPRK"],
      chartStart: 43.6, chartSpan: 5.0,
      prose: [
        "In April 1953, Operation Little Switch broke the 18-month stalemate at Panmunjom by exchanging 684 sick and wounded UN prisoners for 6,670 Communist captives.",
        "Following the July armistice, Operation Big Switch returned over 12,700 UN prisoners—and more than 75,000 KPA and PVA prisoners—while thousands of non-repatriates chose freedom elsewhere."
      ],
      nbFacts: [
        { k: "Little Switch", v: "Apr 1953 (684 UN · 6,670 Comm.)" },
        { k: "Big Switch", v: "Aug–Sep 1953 (88,000+ total)" },
        { k: "Reception Site", v: "Freedom Village, Munsan-ni" }
      ],
      nbQuote: "“After years behind barbed wire, crossing the line into Freedom Village felt like rebirth.”"
    },
    {
      id: "kw19",
      ref: "FILE KW-019 · FINAL OFFENSIVES",
      title: "Pork Chop Hill &amp; Battle of Kumsong",
      shortTitle: "Pork Chop &amp; Kumsong",
      dateLabel: "Apr–Jul 1953",
      startDate: "16 APR 1953", endDate: "20 JUL 1953",
      phases: ["1953"], side: "comm", major: true, layout: "photo-left",
      streamer: "KOREA SUMMER 1953",
      lon: 127.46, lat: 38.43, cardPos: [918, 294],
      gallery: ["kw19"],
      film: "airForceStory",
      photoCaption: "U.S. infantrymen climbing fortified trenches along the central front during the final battles of 1953.",
      reelBeats: [
        "April &amp; July 1953: Fierce clashes rage over the barren outpost Pork Chop Hill.",
        "July 13: China launches the war’s final major offensive against the Kumsong salient.",
        "Lines stabilize just seven days before the armistice ends active fighting."
      ],
      location: "Pork Chop Hill &amp; Kumsong",
      command: "U.S. 7th Div. / ROK II Corps",
      outcome: "Final borders locked pre-truce",
      forcesUn: "U.S. 7th &amp; 45th Inf. Divs., ROK II Corps (Capitol, 3rd, 6th, 8th), Ethiopian &amp; Colombian Bns.",
      forcesComm: "Chinese PVA 20th Army Group (~240,000 troops in final Kumsong strike).",
      loggedBy: "Gen. M. Taylor", approvedBy: "UNC HQ",
      flags: ["USA", "ROK", "COL", "ETH", "PRC"],
      chartStart: 43.5, chartSpan: 3.2,
      prose: [
        "Even as negotiators finalized armistice documents, both sides fought furiously for tactical leverage. In April and July 1953, U.S., Colombian, and Ethiopian troops clashed with Chinese regiments atop Pork Chop Hill.",
        "On July 13, China launched its final major offensive against the Kumsong salient held by ROK II Corps. UN forces stabilized the line just seven days before the ceasefire."
      ],
      nbFacts: [
        { k: "Final Major Battle", v: "Kumsong (13–20 July 1953)" },
        { k: "Pork Chop Hill", v: "April &amp; July 1953 clashes" },
        { k: "Cost", v: "Final weeks claimed thousands more" }
      ],
      nbQuote: "“Holding a worthless hill mattered because both sides refused to blink before peace.”"
    },
    {
      id: "kw20",
      ref: "FILE KW-020 · ARMISTICE AGREEMENT",
      title: "Korean Armistice Signed at Panmunjom",
      shortTitle: "Korean Armistice",
      dateLabel: "27 Jul 1953",
      startDate: "27 JUL 1953", endDate: "27 JUL 1953",
      phases: ["1953", "postwar"], side: "diplomacy", major: true, layout: "parchment-left",
      streamer: "ARMISTICE · 27 JUL 1953",
      lon: 126.678, lat: 37.956, cardPos: [380, 198],
      gallery: ["kw20", "gen_armistice"],
      film: "windUp",
      photoCaption: "Historic photograph of Lt. Gen. William K. Harrison Jr. and Gen. Nam Il signing the Korean Armistice Agreement, July 27, 1953.",
      reelBeats: [
        "July 27, 1953 · 10:00: Armistice signed in silence at Panmunjom truce hall.",
        "22:00 KST: Guns fall silent across the peninsula after 37 months of warfare.",
        "A 4-kilometer-wide DMZ separates North and South Korea—still monitored today."
      ],
      location: "Panmunjom, DMZ",
      command: "Lt. Gen. W.K. Harrison / Gen. Nam Il",
      outcome: "Ceasefire &amp; 4 km DMZ created",
      forcesUn: "Signed by UN Command (U.S. Lt. Gen. W.K. Harrison) on behalf of 21 UN nations.",
      forcesComm: "Signed by KPA Gen. Nam Il and Marshal Peng Dehuai (PVA).",
      loggedBy: "UNC Command", approvedBy: "Pres. Eisenhower",
      flags: ["UN", "USA", "ROK", "UK", "PRC", "DPRK"],
      chartStart: 46.7, chartSpan: 0.9,
      prose: [
        "At 10:00 a.m. on July 27, 1953, U.S. Lt. Gen. William K. Harrison Jr. and North Korean Gen. Nam Il signed the Korean Armistice Agreement in complete silence inside Panmunjom. Twelve hours later, all active gunfire ceased.",
        "The agreement established the 2.5-mile-wide Demilitarized Zone (DMZ). Because no permanent treaty followed, the armistice remains a ceasefire rather than a formal peace treaty."
      ],
      nbFacts: [
        { k: "Signed", v: "10:00 KST, 27 July 1953" },
        { k: "Ceasefire", v: "22:00 KST (12 hours later)" },
        { k: "War Length", v: "3 years, 1 month, 2 days" }
      ],
      nbQuote: "“A truce was forged—not peace—leaving a peninsula split in silence and memory.”"
    },

    /* --- POST-ARMISTICE --- */
    {
      id: "kw21",
      ref: "FILE KW-021 · MEMORIAL ARCHIVE",
      title: "UN Memorial Cemetery &amp; Busan Monument",
      shortTitle: "Busan UN Memorial",
      dateLabel: "1951–Present",
      startDate: "18 JAN 1951", endDate: "PRESENT",
      phases: ["postwar"], side: "diplomacy", major: true, layout: "photo-left",
      lon: 129.09, lat: 35.13, cardPos: [922, 490],
      gallery: ["kw21"],
      film: "windUp",
      photoCaption: "United Nations Memorial Cemetery in Busan—the only UN military cemetery in the world, honoring 21 contributing nations.",
      reelBeats: [
        "Established January 1951 by UN Command as its central war cemetery in Busan.",
        "Over 2,300 service members from 11 nations rest within its tranquil grounds.",
        "Dedicated in 2013, the ABMC U.S. Korean War Monument ensures enduring remembrance."
      ],
      location: "Busan, Republic of Korea",
      command: "UNMCK &amp; ABMC",
      outcome: "Permanent international remembrance",
      forcesUn: "21 UN contributing nations honored; U.S. Korean War Monument dedicated by ABMC in 2013.",
      forcesComm: "Reflects the staggering human sacrifice across every nation and civilian community.",
      loggedBy: "ABMC Curator", approvedBy: "UN Command",
      flags: ["UN", "USA", "ROK", "UK", "CAN", "TUR", "AUS", "FRA"],
      chartStart: 51.8, chartSpan: 4.0,
      prose: [
        "Established by United Nations Command in January 1951, the UN Memorial Cemetery in Busan is the only cemetery of its kind in the world. Over 2,300 service members from 11 nations rest within its grounds.",
        "In 2013, the American Battle Monuments Commission dedicated the U.S. Korean War Monument at Busan alongside the Honolulu Memorial and the Wall of Remembrance in Washington, D.C."
      ],
      nbFacts: [
        { k: "UN Graves", v: "2,300+ graves from 11 nations" },
        { k: "U.S. Dead", v: "36,574 total (33,739 battle)" },
        { k: "Memorials", v: "Busan · Honolulu · Washington, D.C." }
      ],
      nbQuote: "“Our nation honors her sons and daughters who answered the call to defend a country they never knew.”"
    }
  ],

  /* Custom clean inline SVG Flags (44x28 viewBox) */
  flags: {
    USA: { name: "United States", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#b22234"/><g fill="#fff"><rect y="2.2" width="44" height="2.2"/><rect y="6.5" width="44" height="2.2"/><rect y="10.8" width="44" height="2.2"/><rect y="15.1" width="44" height="2.2"/><rect y="19.4" width="44" height="2.2"/><rect y="23.7" width="44" height="2.2"/></g><rect width="19" height="15" fill="#3c3b6e"/><g fill="#fff"><circle cx="3.5" cy="3" r="0.9"/><circle cx="7.5" cy="3" r="0.9"/><circle cx="11.5" cy="3" r="0.9"/><circle cx="15.5" cy="3" r="0.9"/><circle cx="5.5" cy="6" r="0.9"/><circle cx="9.5" cy="6" r="0.9"/><circle cx="13.5" cy="6" r="0.9"/><circle cx="3.5" cy="9" r="0.9"/><circle cx="7.5" cy="9" r="0.9"/><circle cx="11.5" cy="9" r="0.9"/><circle cx="15.5" cy="9" r="0.9"/><circle cx="5.5" cy="12" r="0.9"/><circle cx="9.5" cy="12" r="0.9"/><circle cx="13.5" cy="12" r="0.9"/></g></svg>` },
    ROK: { name: "South Korea", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#f7f7f5"/><circle cx="22" cy="14" r="6.8" fill="#c60c30"/><path d="M15.2,14 A6.8,6.8 0 0,0 28.8,14 A3.4,3.4 0 0,0 22,14 A3.4,3.4 0 0,1 15.2,14 Z" fill="#003478"/><g stroke="#111" stroke-width="1.3"><line x1="8" y1="6" x2="12" y2="3.5"/><line x1="9.3" y1="8" x2="13.3" y2="5.5"/><line x1="32" y1="3.5" x2="36" y2="6"/><line x1="30.7" y1="5.5" x2="34.7" y2="8"/><line x1="8" y1="22" x2="12" y2="24.5"/><line x1="9.3" y1="20" x2="13.3" y2="22.5"/><line x1="32" y1="24.5" x2="36" y2="22"/><line x1="30.7" y1="22.5" x2="34.7" y2="20"/></g></svg>` },
    UN:  { name: "United Nations", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#4b92db"/><circle cx="22" cy="14" r="7.5" fill="none" stroke="#fff" stroke-width="1.1"/><ellipse cx="22" cy="14" rx="3.4" ry="7.5" fill="none" stroke="#fff" stroke-width="0.9"/><line x1="14.5" y1="14" x2="29.5" y2="14" stroke="#fff" stroke-width="0.9"/><path d="M12.5,18 C11,13 13,9 15.5,7.5 M31.5,18 C33,13 31,9 28.5,7.5" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/></svg>` },
    UK:  { name: "United Kingdom", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#012169"/><path d="M0,0 L44,28 M44,0 L0,28" stroke="#fff" stroke-width="5"/><path d="M0,0 L44,28 M44,0 L0,28" stroke="#c8102e" stroke-width="2.2"/><path d="M22,0 V28 M0,14 H44" stroke="#fff" stroke-width="7"/><path d="M22,0 V28 M0,14 H44" stroke="#c8102e" stroke-width="4"/></svg>` },
    CAN: { name: "Canada", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#c8102e"/><rect x="11" width="22" height="28" fill="#fff"/><polygon points="22,6 24,11 29,10 26,14 28,17 23,16.5 23,22 21,22 21,16.5 16,17 18,14 15,10 20,11" fill="#c8102e"/></svg>` },
    AUS: { name: "Australia", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#00008b"/><rect width="22" height="14" fill="#012169"/><path d="M0,0 L22,14 M22,0 L0,14" stroke="#fff" stroke-width="2.8"/><path d="M0,0 L22,14 M22,0 L0,14" stroke="#c8102e" stroke-width="1.2"/><path d="M11,0 V14 M0,7 H22" stroke="#fff" stroke-width="4"/><path d="M11,0 V14 M0,7 H22" stroke="#c8102e" stroke-width="2.2"/><g fill="#fff"><circle cx="11" cy="21" r="2"/><circle cx="33" cy="7" r="1.4"/><circle cx="38" cy="12" r="1.4"/><circle cx="33" cy="21" r="1.4"/><circle cx="29" cy="13" r="1.4"/></g></svg>` },
    TUR: { name: "Turkey", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#e30a17"/><circle cx="18" cy="14" r="6.5" fill="#fff"/><circle cx="19.8" cy="14" r="5.2" fill="#e30a17"/><polygon points="28,14 31,15 29.8,12.2 31.8,10.2 28.8,10.8 27.6,8 26.8,11 24,11.6 26.6,13.4 26,16.4" fill="#fff" transform="rotate(-14 28 13) scale(0.85) translate(5 2)"/></svg>` },
    FRA: { name: "France", svg: `<svg viewBox="0 0 44 28"><rect width="14.7" height="28" fill="#002395"/><rect x="14.7" width="14.7" height="28" fill="#fff"/><rect x="29.3" width="14.7" height="28" fill="#ed2939"/></svg>` },
    NLD: { name: "Netherlands", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="9.4" fill="#ae1c28"/><rect y="9.4" width="44" height="9.3" fill="#fff"/><rect y="18.7" width="44" height="9.3" fill="#21468b"/></svg>` },
    COL: { name: "Colombia", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="14" fill="#fcd116"/><rect y="14" width="44" height="7" fill="#003893"/><rect y="21" width="44" height="7" fill="#ce1126"/></svg>` },
    ETH: { name: "Ethiopia", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="9.4" fill="#078930"/><rect y="9.4" width="44" height="9.3" fill="#fcdd09"/><rect y="18.7" width="44" height="9.3" fill="#da121a"/></svg>` },
    DPRK:{ name: "North Korea", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#024fa2"/><rect y="4.5" width="44" height="19" fill="#fff"/><rect y="6" width="44" height="16" fill="#ed1c27"/><circle cx="15" cy="14" r="5.3" fill="#fff"/><polygon points="15,9.5 16.3,13 20,13 17,15.1 18.1,18.6 15,16.5 11.9,18.6 13,15.1 10,13 13.7,13" fill="#ed1c27"/></svg>` },
    PRC: { name: "China (PVA)", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#de2910"/><polygon points="8,4.5 9.3,8.5 13.5,8.5 10.1,10.9 11.4,14.8 8,12.4 4.6,14.8 5.9,10.9 2.5,8.5 6.7,8.5" fill="#ffde00"/><g fill="#ffde00"><circle cx="16.5" cy="4" r="1.2"/><circle cx="19" cy="7.2" r="1.2"/><circle cx="19" cy="11.2" r="1.2"/><circle cx="16.5" cy="14.2" r="1.2"/></g></svg>` },
    USSR:{ name: "Soviet Union", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#cc0000"/><circle cx="10" cy="9" r="3.6" fill="none" stroke="#ffd700" stroke-width="1.3"/><line x1="7" y1="12" x2="12.8" y2="6.2" stroke="#ffd700" stroke-width="1.4"/><polygon points="10,2.5 10.8,4.6 13,4.6 11.2,5.8 11.8,7.8 10,6.6 8.2,7.8 8.8,5.8 7,4.6 9.2,4.6" fill="#ffd700"/></svg>` }
  },

  casualties: {
    un: [
      { label: "Republic of Korea (Military Dead/MIA)", val: "~162,400", pct: 26 },
      { label: "United States (Dead / Missing)", val: "36,574", pct: 6 },
      { label: "Turkey, UK, Canada &amp; 17 Other UN Nations", val: "~4,100", pct: 2 },
      { label: "United States (Wounded in Action)", val: "103,284", pct: 17 }
    ],
    comm: [
      { label: "North Korea (Est. Military Dead/MIA)", val: "~385,000–408,000", pct: 65 },
      { label: "China / PVA (Est. Dead/MIA)", val: "~198,000–400,000", pct: 52 },
      { label: "Soviet Union (Air Defense Advisors)", val: "299", pct: 1 }
    ],
    civ: [
      { label: "Korean Civilians (North &amp; South, Est.)", val: "1.6M–3.0M", pct: 100 }
    ]
  },

  buildChartColumns: function () {
    const cols = [
      { label: "1945–46", yearStart: "1945" },
      { label: "1947", yearStart: null },
      { label: "1948", yearStart: "1948" },
      { label: "1949", yearStart: null }
    ];
    const mos = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    for (let y = 1950; y <= 1953; y++) {
      for (let m = 0; m < 12; m++) {
        cols.push({
          label: `${mos[m]} '${String(y).slice(2)}`,
          yearStart: m === 0 ? String(y) : null
        });
      }
    }
    cols.push(
      { label: "1954", yearStart: "1954+" },
      { label: "1955", yearStart: null },
      { label: "1956–70", yearStart: null },
      { label: "Present", yearStart: null }
    );
    return cols;
  }
};
