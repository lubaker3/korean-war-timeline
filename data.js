/* ==========================================================================
   KOREAN WAR TIMELINE EXPERIENCE — 5TH-GRADE READABLE DATASET (27 EVENTS)
   Written in clear, vivid, age-appropriate language (short sentences,
   plain words, jargon explained) while preserving full historical accuracy.
   24 unique events strictly inside 1950–1953 + 2 Pre-War + 1 Post-Armistice.
   ========================================================================== */

window.KW_DATA = {
  /* Verified Public-Domain Archival Film Library (NARA / DoD / Internet Archive / Wikimedia) */
  films: {
    thisIsKorea: {
      title: "This Is Korea! (1951 · Archive.org)",
      url: "https://archive.org/details/gov.ntis.ava18577vnb1"
    },
    winterWar: {
      title: "Winter War: Inchon, Seoul &amp; Pyongyang (NARA)",
      url: "https://archive.org/details/gov.archives.arc.2569707"
    },
    secondSeoul: {
      title: "UN Forces in the Battle of Seoul (Wikimedia)",
      url: "https://commons.wikimedia.org/wiki/File:UN_forces_during_the_Second_Battle_of_Seoul,_1950.webm"
    },
    chosinHungnam: {
      title: "Chosin to Hungnam: U.S. Marines (Archive.org)",
      url: "https://archive.org/details/81594-us-navy-with-the-marines-chosin-to-hungnam-vwr"
    },
    turkishBrigade: {
      title: "Turkish Brigade &amp; U.S. 1st Cav, Dec 1950 (NARA)",
      url: "https://commons.wikimedia.org/wiki/File:Korean_War_Turkish_Brigade_and_US_1_Cav_Div_Dec_1-2_1950.ogv"
    },
    chineseEnter: {
      title: "China Enters the Korean War (NARA)",
      url: "https://archive.org/details/gov.archives.arc.2569442"
    },
    airForceStory: {
      title: "Air Force Story: Korea's Final Phase (DoD)",
      url: "https://archive.org/details/gov.dod.dimoc.38550"
    },
    windUp: {
      title: "Korean Wind-Up: Truce &amp; Prisoners (NARA)",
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
      buttonHtml: "1945–1949<span class='hide-xs'> | Before <em>the</em> War</span>",
      shortLabel: "1945–1949",
      eyebrow: "BEFORE THE WAR",
      legendYear: "1945–49",
      legendSub: "BEFORE WAR",
      isTextYear: true,
      bannerTitle: "Korea Split in Two",
      bannerSub: "A temporary map line becomes a real border between two countries",
      dimLegend: true,
      chartBg: "chart_1950",
      chartScrollCol: 0,
      hasIntroModal: true,
      intro: {
        eyebrow: "1945–1949 · BEFORE THE WAR",
        title: "Before the War Began",
        paragraphs: [
          "When World War II ended in 1945, Japan gave up control of Korea. Two big winners—the United States and the Soviet Union—split Korea in half along a line called the 38th parallel.",
          "It was only supposed to be temporary. Instead, the two sides disagreed on how to run the country. By 1948, Korea had two separate governments: South Korea and North Korea.",
          "In 1949, most American and Soviet soldiers went home. Soon, fights broke out along the border, and North Korea built up a strong army with tanks from the Soviet Union."
        ],
        stats: [
          { val: "Aug 1945", lbl: "Korea Split in Two" },
          { val: "2 Countries", lbl: "Created in 1948" },
          { val: "135,000+", lbl: "North Korean Troops" }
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
      eyebrow: "SUMMER 1950",
      legendYear: "1950",
      legendSub: "JUN–JUL",
      bannerTitle: "The War Begins",
      bannerSub: "North Korea invades South Korea and quickly captures Seoul",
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
      eyebrow: "SEPTEMBER 1950",
      legendYear: "1950",
      legendSub: "SEP",
      bannerTitle: "Pusan &amp; the Surprise Landing",
      bannerSub: "UN troops hold a tiny corner, then land behind enemy lines at Inchon",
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
      eyebrow: "FALL 1950",
      legendYear: "1950",
      legendSub: "OCT–NOV",
      bannerTitle: "Push North &amp; China Joins",
      bannerSub: "UN troops reach China's border, then face a huge surprise attack",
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
      eyebrow: "WINTER 1950–1951",
      legendYear: "1951",
      legendSub: "DEC–JAN",
      bannerTitle: "The Freezing Retreat",
      bannerSub: "Chinese troops push south and take Seoul in bitter winter cold",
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
      eyebrow: "SPRING &amp; FALL 1951",
      legendYear: "1951",
      legendSub: "MAR–NOV",
      bannerTitle: "Fighting Slows Down",
      bannerSub: "UN wins back Seoul and both sides dig in near the middle of Korea",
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
      eyebrow: "1952 · STALEMATE",
      legendYear: "1952",
      legendSub: "NO WINNER",
      bannerTitle: "Battles for Hills &amp; Skies",
      bannerSub: "Jet planes duel high overhead while peace talks get stuck",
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
      eyebrow: "SUMMER 1953",
      legendYear: "1953",
      legendSub: "THE TRUCE",
      bannerTitle: "Last Battles &amp; the Truce",
      bannerSub: "Prisoners head home and leaders finally sign a ceasefire in July",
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
      buttonHtml: "After <em>the</em> Truce",
      shortLabel: "After the Truce",
      eyebrow: "1953–TODAY",
      legendYear: "1953+",
      legendSub: "DMZ &amp; MEMORY",
      isTextYear: true,
      bannerTitle: "Still Divided, Always Remembered",
      bannerSub: "A guarded border separates two Koreas while memorials honor the fallen",
      dimLegend: true,
      chartBg: "chart_1953",
      chartScrollCol: 46,
      hasIntroModal: true,
      intro: {
        eyebrow: "1953–TODAY · REMEMBERING",
        title: "After the Truce",
        paragraphs: [
          "On July 27, 1953, leaders signed an armistice (a truce) that stopped the shooting. Even today, no official peace treaty has been signed.",
          "A 2.5-mile-wide strip of land called the DMZ (Demilitarized Zone) still separates North Korea and South Korea.",
          "The war caused terrible loss—over 2 million everyday people died, along with hundreds of thousands of soldiers. Today, peaceful memorials in Busan, Hawaii, and Washington, D.C. honor everyone who served."
        ],
        stats: [
          { val: "155 mi", lbl: "Length of the DMZ" },
          { val: "21 Countries", lbl: "Helped South Korea" },
          { val: "2.5M+", lbl: "Total Lives Lost" }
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

  /* 27 Unique Events — Written clearly for a 5th-grade audience */
  events: [
    /* --- BEFORE THE WAR (1945–1949) --- */
    {
      id: "kw01",
      ref: "STORY 1 · 1945–1948",
      title: "Korea Is Split at the 38th Parallel",
      shortTitle: "Korea Split in Two",
      dateLabel: "Aug 1945",
      startDate: "15 AUG 1945", endDate: "15 AUG 1948",
      phases: ["prewar"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 127.00, lat: 38.00, cardPos: [420, 300],
      gallery: ["kw01"],
      film: "thisIsKorea",
      photoCaption: "In September 1945, Japanese leaders surrendered in Seoul after World War II ended.",
      reelBeats: [
        "August 1945: World War II ends, and Japan gives up control of Korea.",
        "U.S. and Soviet leaders draw a line across the middle called the 38th parallel.",
        "By 1948, that line splits Korea into two separate countries."
      ],
      location: "Seoul &amp; the middle of Korea",
      command: "U.S. &amp; Soviet leaders",
      outcome: "Two separate countries: North &amp; South Korea",
      forcesUn: "U.S. soldiers helping set up South Korea under leader Syngman Rhee.",
      forcesComm: "Soviet soldiers helping set up North Korea under leader Kim Il-sung.",
      loggedBy: "J.R. Hodge", approvedBy: "U.S. State Dept.",
      flags: ["USA", "USSR", "ROK", "DPRK"],
      chartStart: 0.0, chartSpan: 2.8,
      prose: [
        "When World War II ended in 1945, Japan had to leave Korea. To make it simple, the United States and the Soviet Union split Korea in half at a line on the map called the 38th parallel.",
        "The line was meant to last a short time. Instead, the two sides could not agree. By 1948, South Korea and North Korea became two separate countries with very different governments."
      ],
      nbFacts: [
        { k: "What is 38°N?", v: "A map line cutting Korea in half" },
        { k: "New Countries", v: "South Korea &amp; North Korea (1948)" },
        { k: "Big Problem", v: "Two sides could not agree" }
      ],
      nbQuote: "“A simple line on a map ended up dividing families for generations.”"
    },
    {
      id: "kw02",
      ref: "STORY 2 · 1949–1950",
      title: "Border Fights &amp; New Tanks",
      shortTitle: "Border Fights",
      dateLabel: "1949–1950",
      startDate: "01 JAN 1949", endDate: "24 JUN 1950",
      phases: ["prewar"], side: "comm", major: false, layout: "photo-left",
      lon: 126.56, lat: 37.97, cardPos: [870, 290],
      gallery: ["kw02", "gen_splash"],
      film: "thisIsKorea",
      photoCaption: "A Soviet-built T-34 tank—North Korea received more than 150 of these before the war began.",
      reelBeats: [
        "1949: Most American and Soviet soldiers leave Korea.",
        "Small fights keep breaking out along the border between North and South.",
        "North Korea gathers tanks and planes, preparing for a big attack."
      ],
      location: "Border near Kaesong",
      command: "Kim Il-sung &amp; Syngman Rhee",
      outcome: "North Korea prepares to invade",
      forcesUn: "South Korean Army (about 98,000 soldiers, with no heavy tanks).",
      forcesComm: "North Korean Army (about 135,000 soldiers and over 150 Soviet tanks).",
      loggedBy: "KMAG Intel", approvedBy: "FEC Tokyo",
      flags: ["DPRK", "ROK", "USSR", "PRC"],
      chartStart: 3.0, chartSpan: 1.85,
      prose: [
        "By 1949, most American and Soviet soldiers had gone home. Still, soldiers from North and South Korea fought hundreds of small battles along the border.",
        "At the same time, North Korea built a much stronger army with heavy T-34 tanks and planes from the Soviet Union. In early 1950, North Korean leader Kim Il-sung got permission to attack South Korea."
      ],
      nbFacts: [
        { k: "North Korea", v: "135,000 troops &amp; 150+ tanks" },
        { k: "South Korea", v: "98,000 troops &amp; no heavy tanks" },
        { k: "Where", v: "Border towns near Kaesong" }
      ],
      nbQuote: "“By the spring of 1950, everyone knew big trouble was coming.”"
    },

    /* --- 1950 (11 EVENTS) --- */
    {
      id: "kw03",
      ref: "STORY 3 · JUNE 1950",
      title: "The War Begins &amp; Fall of Seoul",
      shortTitle: "Invasion &amp; Seoul Falls",
      dateLabel: "25–28 Jun 1950",
      startDate: "25 JUN 1950", endDate: "28 JUN 1950",
      phases: ["jun1950"], side: "comm", major: true, layout: "parchment-left",
      streamer: "UN DEFENSIVE 1950",
      lon: 126.978, lat: 37.566, cardPos: [400, 260],
      gallery: ["kw03", "gen_seoul"],
      film: "thisIsKorea",
      photoCaption: "Soldiers rushed to stop powerful North Korean tanks rolling south toward Seoul in June 1950.",
      reelBeats: [
        "June 25, 1950: Before sunrise, North Korea crosses the border into South Korea.",
        "South Korean soldiers do not have strong enough weapons to stop the tanks.",
        "Seoul falls in three days, and the United Nations votes to help South Korea."
      ],
      location: "From the border to Seoul",
      command: "North &amp; South Korean generals",
      outcome: "Seoul captured; UN joins the fight",
      forcesUn: "South Korean Army, soon backed by U.S. planes and ships.",
      forcesComm: "North Korean Army led by fast tank units.",
      loggedBy: "Gen. W.F. Dean", approvedBy: "UN HQ",
      flags: ["DPRK", "ROK", "USA", "UN"],
      chartStart: 9.2, chartSpan: 0.85,
      prose: [
        "Early on Sunday morning, June 25, 1950, North Korean soldiers and tanks crossed the border into South Korea. The surprise attack pushed South Korea's army back fast.",
        "Only three days later, North Korea captured Seoul, the capital city. Right away, the United Nations voted to send help, and the United States stepped in to defend South Korea."
      ],
      nbFacts: [
        { k: "Start Time", v: "4:00 a.m. on June 25, 1950" },
        { k: "Capital City", v: "Seoul fell on June 28" },
        { k: "World Help", v: "UN voted to defend South Korea" }
      ],
      nbQuote: "“In just three days, a border fight became a worldwide crisis.”"
    },
    {
      id: "kw04",
      ref: "STORY 4 · JULY 1950",
      title: "First U.S. Battle at Osan",
      shortTitle: "Battle of Osan",
      dateLabel: "5 Jul 1950",
      startDate: "05 JUL 1950", endDate: "05 JUL 1950",
      phases: ["jun1950"], side: "un", major: false, layout: "photo-left",
      lon: 127.07, lat: 37.15, cardPos: [878, 360],
      gallery: ["kw04"],
      film: "thisIsKorea",
      photoCaption: "A U.S. Army bazooka team near Osan during the very first American ground battle of the war.",
      reelBeats: [
        "July 5, 1950: 540 American soldiers dig in on rainy hills near Osan.",
        "33 North Korean tanks roll past—old rocket launchers bounce right off them!",
        "The small American team is pushed back, but buys precious hours for more troops."
      ],
      location: "Hills near Osan",
      command: "Lt. Col. Charles B. Smith",
      outcome: "Delayed enemy tanks for 7 hours",
      forcesUn: "540 U.S. Army soldiers called Task Force Smith.",
      forcesComm: "About 5,000 North Korean soldiers and 33 T-34 tanks.",
      loggedBy: "24th Inf. Div.", approvedBy: "Eighth Army",
      flags: ["USA", "DPRK"],
      chartStart: 10.1, chartSpan: 0.8,
      prose: [
        "On July 5, 1950, a small group of 540 American soldiers called Task Force Smith hurried to Korea. They hoped just showing up would slow North Korea down.",
        "Instead, 33 heavy tanks drove right through the rain. The Americans' old rocket launchers could not stop the thick steel. They had to retreat after seven hours, but they gave other U.S. troops time to arrive."
      ],
      nbFacts: [
        { k: "Outnumbered", v: "540 Americans vs. 5,000 enemy troops" },
        { k: "Weather", v: "Heavy summer rain &amp; thick fog" },
        { k: "Big Lesson", v: "Army needed stronger anti-tank weapons" }
      ],
      nbQuote: "“We held on as long as we could so help could reach Korea.”"
    },
    {
      id: "kw05",
      ref: "STORY 5 · JULY 1950",
      title: "Fighting to Hold Taejon",
      shortTitle: "Battle of Taejon",
      dateLabel: "14–21 Jul 1950",
      startDate: "14 JUL 1950", endDate: "21 JUL 1950",
      phases: ["jun1950"], side: "comm", major: false, layout: "parchment-left",
      lon: 127.385, lat: 36.35, cardPos: [414, 466],
      gallery: ["kw05"],
      film: "thisIsKorea",
      photoCaption: "Gen. William F. Dean helped fight enemy tanks in Taejon using newer, stronger rocket launchers.",
      reelBeats: [
        "July 1950: U.S. soldiers fight street-by-street to hold the rail town of Taejon.",
        "Brand-new bigger 'Super Bazookas' finally destroy North Korean tanks.",
        "Taejon falls, but the delay saves the southern port city of Pusan."
      ],
      location: "Taejon, South Korea",
      command: "Gen. William F. Dean",
      outcome: "Town lost, but bought time for Pusan",
      forcesUn: "U.S. 24th Infantry Division &amp; South Korean troops.",
      forcesComm: "Two North Korean divisions with tank support.",
      loggedBy: "Col. R.L. Martin", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "DPRK"],
      chartStart: 10.4, chartSpan: 0.8,
      prose: [
        "Taejon was a busy train and road town that U.S. troops tried hard to protect. This time, soldiers had brand-new 3.5-inch 'Super Bazookas' that could actually stop T-34 tanks.",
        "After fierce fighting in the city streets, North Korea took Taejon and captured General William F. Dean. Still, the brave delay gave UN troops time to build a strong defense around Pusan."
      ],
      nbFacts: [
        { k: "New Tool", v: "Stronger 3.5-inch 'Super Bazooka'" },
        { k: "Brave Act", v: "Gen. Dean earned the Medal of Honor" },
        { k: "Why It Mattered", v: "Gave time to protect Pusan" }
      ],
      nbQuote: "“We lost Taejon, but we bought the time needed to save the war.”"
    },
    {
      id: "kw06",
      ref: "STORY 6 · AUG–SEP 1950",
      title: "Holding the Pusan Perimeter",
      shortTitle: "Pusan Perimeter",
      dateLabel: "Aug–Sep 1950",
      startDate: "04 AUG 1950", endDate: "18 SEP 1950",
      phases: ["sep1950"], side: "un", major: true, layout: "parchment-left",
      streamer: "UN DEFENSIVE 1950",
      lon: 128.48, lat: 35.62, cardPos: [926, 480],
      gallery: ["kw06", "gen_pusan"],
      film: "thisIsKorea",
      photoCaption: "A U.S. big gun firing across the Naktong River to protect the final corner of South Korea in August 1950.",
      reelBeats: [
        "August 1950: South Korea and UN troops are pushed into one small corner near Pusan.",
        "General Walker orders his soldiers to stand firm and keep the vital harbor open.",
        "Ships bring in fresh troops and supplies every day until the enemy runs out of steam."
      ],
      location: "Pusan &amp; Naktong River",
      command: "Lt. Gen. Walton Walker",
      outcome: "UN held the port &amp; stopped the advance",
      forcesUn: "U.S. Army &amp; Marines, South Korean Army, and British troops.",
      forcesComm: "North Korean Army (~98,000 tired troops low on supplies).",
      loggedBy: "Eighth Army G-3", approvedBy: "Gen. D. MacArthur",
      flags: ["USA", "ROK", "UK", "AUS", "UN", "DPRK"],
      chartStart: 11.1, chartSpan: 1.7,
      prose: [
        "By August 1950, North Korea controlled almost the whole country! South Korean and UN troops were trapped in a 140-mile corner around the port city of Pusan, where ships brought food, trucks, and soldiers.",
        "General Walton Walker told his troops: 'Stand or die.' Whenever North Korea attacked one spot, UN soldiers raced there on trains to block it. By September, North Korea's army was worn out."
      ],
      nbFacts: [
        { k: "Size of Line", v: "140 miles around Pusan harbor" },
        { k: "Key City", v: "Pusan brought ships &amp; supplies" },
        { k: "Teamwork", v: "140,000+ UN &amp; ROK defenders" }
      ],
      nbQuote: "“Stand or die. If some of us must die, we will fight together.” — Gen. Walker"
    },
    {
      id: "kw07",
      ref: "STORY 7 · SEPTEMBER 1950",
      title: "The Surprise Landing at Inchon",
      shortTitle: "Inchon Landing",
      dateLabel: "15 Sep 1950",
      startDate: "15 SEP 1950", endDate: "19 SEP 1950",
      phases: ["sep1950"], side: "un", major: true, layout: "photo-left",
      streamer: "UN OFFENSIVE 1950",
      lon: 126.705, lat: 37.456, cardPos: [380, 366],
      gallery: ["kw07", "gen_inchon"],
      film: "winterWar",
      photoCaption: "U.S. Marines carrying ladders on landing boats right before climbing Inchon’s harbor walls.",
      reelBeats: [
        "September 15, 1950: 261 ships from 6 nations gather outside Inchon harbor.",
        "Inchon has giant 32-foot tides and tall concrete walls—almost impossible to attack!",
        "Marines climb ladders over the wall and cut off North Korea’s supply roads."
      ],
      location: "Inchon Harbor, Yellow Sea",
      command: "Gen. Douglas MacArthur",
      outcome: "Huge surprise victory that flipped the war",
      forcesUn: "U.S. &amp; South Korean Marines, U.S. Army, plus ships from 6 countries.",
      forcesComm: "North Korean harbor guards (~2,000–6,500 defenders).",
      loggedBy: "X Corps HQ", approvedBy: "CINCPAC",
      flags: ["USA", "ROK", "UK", "CAN", "AUS", "UN", "DPRK"],
      chartStart: 12.4, chartSpan: 0.8,
      prose: [
        "Many leaders thought attacking Inchon was crazy. The harbor had giant 32-foot tides, deep mud, and tall concrete walls. General Douglas MacArthur said that was exactly why the enemy would never expect it!",
        "On September 15, 1950, U.S. and South Korean Marines climbed ladders straight up the seawalls. The bold surprise cut off North Korea's army from its food and fuel, turning the whole war around."
      ],
      nbFacts: [
        { k: "Giant Tides", v: "Water rose &amp; fell 32 feet!" },
        { k: "Big Fleet", v: "261 ships from 6 nations" },
        { k: "Code Name", v: "Operation Chromite" }
      ],
      nbQuote: "“The enemy never expected anyone to land right in their backyard.”"
    },
    {
      id: "kw08",
      ref: "STORY 8 · SEPTEMBER 1950",
      title: "Winning Back Seoul",
      shortTitle: "Seoul Won Back",
      dateLabel: "22–28 Sep 1950",
      startDate: "22 SEP 1950", endDate: "28 SEP 1950",
      phases: ["sep1950"], side: "un", major: false, layout: "parchment-left",
      lon: 126.978, lat: 37.566, cardPos: [430, 198],
      gallery: ["kw08", "gen_seoul"],
      film: "secondSeoul",
      photoCaption: "UN troops fighting behind sandbags in the streets of Seoul during the September 1950 battle.",
      reelBeats: [
        "September 22, 1950: Marines push from Inchon into the capital city of Seoul.",
        "Tough street fighting breaks out behind sandbags and brick walls.",
        "On September 27, South Korea's flag flies over the Capitol building again!"
      ],
      location: "Seoul, South Korea",
      command: "Maj. Gen. Edward Almond",
      outcome: "Seoul returned to South Korea",
      forcesUn: "U.S. Marines, U.S. Army &amp; South Korean soldiers.",
      forcesComm: "About 20,000 North Korean defenders inside the city.",
      loggedBy: "1st Marine Div.", approvedBy: "X Corps",
      flags: ["USA", "ROK", "DPRK"],
      chartStart: 12.7, chartSpan: 0.8,
      prose: [
        "Right after landing at Inchon, U.S. and South Korean troops headed straight to Seoul. Around 20,000 North Korean soldiers built sandbag walls across the streets to try to stop them.",
        "After a week of hard block-by-block fighting, UN forces won back the capital. On September 27, South Korea's flag was raised once again as troops from Pusan linked up."
      ],
      nbFacts: [
        { k: "Hard Fight", v: "One week of street-by-street combat" },
        { k: "Happy Moment", v: "Flag raised again on Sep 27" },
        { k: "Team Link-Up", v: "Pusan &amp; Inchon armies met Sep 26" }
      ],
      nbQuote: "“Every street corner was stacked with sandbags and smoke.”"
    },
    {
      id: "kw09",
      ref: "STORY 9 · OCTOBER 1950",
      title: "Capturing Pyongyang",
      shortTitle: "Fall of Pyongyang",
      dateLabel: "19 Oct 1950",
      startDate: "07 OCT 1950", endDate: "25 OCT 1950",
      phases: ["nov1950"], side: "un", major: false, layout: "parchment-left",
      streamer: "UN OFFENSIVE 1950",
      lon: 125.762, lat: 39.039, cardPos: [380, 344],
      gallery: ["kw09"],
      film: "winterWar",
      photoCaption: "U.S. 1st Cavalry soldiers moving through North Korea’s capital city, Pyongyang, in October 1950.",
      reelBeats: [
        "October 7, 1950: UN forces cross the 38th parallel into North Korea.",
        "October 19: South Korean and U.S. troops enter North Korea's capital, Pyongyang.",
        "Many hope the war will end by Christmas—not knowing China is moving closer."
      ],
      location: "Pyongyang, North Korea",
      command: "Lt. Gen. Walker &amp; Gen. Paik Sun-yup",
      outcome: "North Korea's capital captured",
      forcesUn: "U.S. Eighth Army, South Korean 1st Div. &amp; British troops.",
      forcesComm: "Retreating North Korean troops (and first hidden Chinese scouts).",
      loggedBy: "1st Cav. Div.", approvedBy: "UNC HQ",
      flags: ["USA", "ROK", "UK", "AUS", "UN", "DPRK"],
      chartStart: 13.2, chartSpan: 0.9,
      prose: [
        "With South Korea safe, the United Nations decided to push north across the 38th parallel to try to unite Korea. On October 19, South Korean and American troops marched into Pyongyang, North Korea's capital.",
        "Leaders hoped the troops would be home by Christmas. They did not realize that hundreds of thousands of Chinese soldiers were secretly crossing the border at night."
      ],
      nbFacts: [
        { k: "Date", v: "October 19, 1950" },
        { k: "Big Hope", v: "Leaders thought war would end soon" },
        { k: "Hidden Clue", v: "First Chinese prisoners caught Oct 25" }
      ],
      nbQuote: "“Everyone hoped to go home for Christmas—until a huge new army appeared.”"
    },
    {
      id: "kw22",
      ref: "STORY 10 · OCTOBER 1950",
      title: "Mines in Wonsan Harbor",
      shortTitle: "Wonsan Landing",
      dateLabel: "Oct 1950",
      startDate: "10 OCT 1950", endDate: "28 OCT 1950",
      phases: ["nov1950"], side: "un", major: false, layout: "photo-left",
      lon: 127.44, lat: 39.15, cardPos: [906, 318],
      gallery: ["kw22"],
      film: "winterWar",
      photoCaption: "The huge battleship USS Missouri helped shell enemy targets along Korea’s east coast.",
      reelBeats: [
        "October 1950: U.S. ships sail around Korea to land Marines at Wonsan.",
        "Over 2,000 floating underwater mines stall the fleet in the sea for days!",
        "Fast South Korean troops arrive by road and capture Wonsan BEFORE the Marines land."
      ],
      location: "Wonsan Harbor, East Sea",
      command: "Adm. A. Struble &amp; Gen. E. Almond",
      outcome: "East-coast supply port captured",
      forcesUn: "U.S. Navy warships, U.S. Marines &amp; fast-moving South Korean Army.",
      forcesComm: "North Korean defenders &amp; underwater mines built with Soviet help.",
      loggedBy: "TF 77 Log", approvedBy: "CINCPAC",
      flags: ["USA", "ROK", "UN", "DPRK", "USSR"],
      chartStart: 13.7, chartSpan: 0.9,
      prose: [
        "After Inchon, American ships sailed around Korea to land troops at the east coast port of Wonsan. When they arrived, more than 2,000 underwater explosive mines blocked the water!",
        "Ships sailed back and forth waiting for minesweepers—so soldiers joked it was 'Operation Yo-Yo.' Meanwhile, South Korean soldiers marched up the coast by land and captured Wonsan first!"
      ],
      nbFacts: [
        { k: "Big Surprise", v: "2,000+ mines blocked the harbor" },
        { k: "Funny Nickname", v: "Soldiers called it 'Operation Yo-Yo'" },
        { k: "Who Got First", v: "South Korean Army by land!" }
      ],
      nbQuote: "“By the time our ships could park, our allies had already walked into town!”"
    },
    {
      id: "kw11",
      ref: "STORY 11 · NOV–DEC 1950",
      title: "China Attacks at Chongchon River",
      shortTitle: "Chongchon River",
      dateLabel: "25 Nov–2 Dec 1950",
      startDate: "25 NOV 1950", endDate: "02 DEC 1950",
      phases: ["nov1950"], side: "comm", major: false, layout: "parchment-left",
      lon: 125.81, lat: 39.67, cardPos: [364, 174],
      gallery: ["kw11"],
      film: "turkishBrigade",
      photoCaption: "UN artillery crews fighting hard during the cold November 1950 retreat along the Chongchon River.",
      reelBeats: [
        "November 25, 1950: China enters the war with a giant nighttime attack.",
        "Brave soldiers from Turkey help guard the back of the retreating UN army.",
        "American &amp; UN troops retreat nearly 200 miles south back toward Seoul."
      ],
      location: "Chongchon River Valley",
      command: "Marshal Peng Dehuai &amp; Gen. W. Walker",
      outcome: "UN forced into a long 200-mile retreat",
      forcesUn: "U.S. Eighth Army, South Korea, Turkey &amp; British troops.",
      forcesComm: "Chinese People’s Volunteer Army (about 230,000 troops).",
      loggedBy: "Eighth Army G-2", approvedBy: "UNC HQ",
      flags: ["PRC", "DPRK", "USA", "ROK", "TUR", "UN"],
      chartStart: 14.7, chartSpan: 0.8,
      prose: [
        "China worried about UN troops coming right up to its border. On November 25, 1950, Chinese leader Peng Dehuai launched a massive surprise attack at night, using bugles and whistles to signal his troops.",
        "Soldiers from Turkey fought bravely to protect the escaping UN army. U.S. Eighth Army began the longest retreat in American history—heading nearly 200 miles south."
      ],
      nbFacts: [
        { k: "New Country", v: "China entered the war in huge numbers" },
        { k: "Tactics", v: "Silent daytime hiding &amp; night attacks" },
        { k: "Brave Allies", v: "Turkish Brigade guarded the retreat" }
      ],
      nbQuote: "“We face an entirely new war.” — Gen. Douglas MacArthur, November 1950"
    },
    {
      id: "kw10",
      ref: "STORY 12 · NOV–DEC 1950",
      title: "Battle of the Chosin Reservoir",
      shortTitle: "Chosin Reservoir",
      dateLabel: "Nov–Dec 1950",
      startDate: "27 NOV 1950", endDate: "13 DEC 1950",
      phases: ["nov1950"], side: "comm", major: true, layout: "photo-left",
      streamer: "CCF INTERVENTION 1950–51",
      lon: 127.20, lat: 40.50, cardPos: [894, 186],
      gallery: ["kw10", "gen_chosin"],
      film: "chosinHungnam",
      photoCaption: "A steel bridge dropped by parachute helped Marines cross a giant cliff gap in December 1950.",
      reelBeats: [
        "Late November 1950: 120,000 Chinese soldiers surround 30,000 UN troops in deep snow.",
        "It gets so cold—minus 30°F—that engines freeze and medicine turns to ice!",
        "Cargo planes drop a bridge from the sky so troops can fight their way to the sea."
      ],
      location: "Chosin Reservoir mountains",
      command: "Maj. Gen. O.P. Smith",
      outcome: "UN troops broke free to the coast",
      forcesUn: "30,000 U.S. Marines, U.S. Army soldiers &amp; British Royal Marines.",
      forcesComm: "120,000 Chinese soldiers also fighting freezing weather.",
      loggedBy: "1st Marine Div.", approvedBy: "X Corps",
      flags: ["USA", "UK", "ROK", "UN", "PRC"],
      chartStart: 14.8, chartSpan: 1.0,
      prose: [
        "High in the snowy mountains of North Korea, 120,000 Chinese soldiers surrounded about 30,000 U.S. Marines, Army soldiers, and British troops. Temperatures dropped to 30 degrees below zero!",
        "Both sides suffered terribly from the cold. For 17 days, the trapped troops fought downhill toward the ocean. When a mountain bridge was blown up, airplanes dropped huge steel bridge pieces by parachute so they could cross!"
      ],
      nbFacts: [
        { k: "How Cold?", v: "Down to -30°F (-34°C)!" },
        { k: "Outnumbered", v: "30,000 UN vs. 120,000 Chinese" },
        { k: "Amazing Rescue", v: "Steel bridge dropped by parachute" }
      ],
      nbQuote: "“Retreat? No—we’re just attacking in another direction!” — Gen. O.P. Smith"
    },
    {
      id: "kw12",
      ref: "STORY 13 · DECEMBER 1950",
      title: "The Great Rescue at Hungnam",
      shortTitle: "Hungnam Rescue",
      dateLabel: "10–24 Dec 1950",
      startDate: "10 DEC 1950", endDate: "24 DEC 1950",
      phases: ["jan1951"], side: "un", major: true, layout: "parchment-left",
      streamer: "CCF INTERVENTION 1950–51",
      lon: 127.62, lat: 39.83, cardPos: [894, 240],
      gallery: ["kw12"],
      film: "chosinHungnam",
      photoCaption: "A Navy ship off Hungnam harbor on Christmas Eve 1950, after rescuing soldiers and families.",
      reelBeats: [
        "December 1950: 193 UN ships wait in Hungnam harbor to rescue escaping troops.",
        "One cargo ship—the SS Meredith Victory—saves 14,000 Korean refugees at once!",
        "By Christmas Eve, 105,000 troops and 98,000 everyday people sail safely south."
      ],
      location: "Hungnam Port, East Sea",
      command: "Rear Adm. James H. Doyle",
      outcome: "Over 200,000 people saved by sea",
      forcesUn: "193 U.S. &amp; UN Navy ships protecting U.S. and Korean troops.",
      forcesComm: "Chinese soldiers surrounding the harbor edge.",
      loggedBy: "TF 90 Flag", approvedBy: "X Corps",
      flags: ["USA", "ROK", "UN", "PRC"],
      chartStart: 15.3, chartSpan: 0.85,
      prose: [
        "After breaking free from Chosin, soldiers hurried to the harbor at Hungnam. Nearly 200 ships formed a huge rescue fleet while warships kept enemy troops back.",
        "Thousands of scared Korean families begged to escape too. Commanders saved 98,000 civilians—including 14,000 crowded onto ONE cargo ship built for only 12 passengers—and finished on Christmas Eve!"
      ],
      nbFacts: [
        { k: "People Saved", v: "105,000 troops &amp; 98,000 civilians" },
        { k: "Hero Ship", v: "SS Meredith Victory carried 14,000" },
        { k: "Finished", v: "Christmas Eve, December 24, 1950" }
      ],
      nbQuote: "“Not a single soldier or family was left behind—a true Christmas miracle.”"
    },

    /* --- 1951 (6 EVENTS) --- */
    {
      id: "kw13",
      ref: "STORY 14 · JAN–FEB 1951",
      title: "Seoul Falls Again &amp; Stand at Chipyong-ni",
      shortTitle: "Chipyong-ni Stand",
      dateLabel: "Jan–Feb 1951",
      startDate: "01 JAN 1951", endDate: "15 FEB 1951",
      phases: ["jan1951"], side: "comm", major: false, layout: "photo-left",
      lon: 127.00, lat: 37.55, cardPos: [400, 344],
      gallery: ["kw13"],
      film: "chineseEnter",
      photoCaption: "UN machine-gunners guarding snowy hills during the brave February 1951 stand at Chipyong-ni.",
      reelBeats: [
        "January 4, 1951: Chinese and North Korean troops capture Seoul a second time.",
        "New leader General Matthew Ridgway inspires tired UN troops to stand tall.",
        "In February, U.S. and French soldiers stop four Chinese divisions at Chipyong-ni."
      ],
      location: "Seoul &amp; Chipyong-ni",
      command: "Lt. Gen. Matthew B. Ridgway",
      outcome: "Stopped the Chinese push south",
      forcesUn: "U.S. 23rd Regiment &amp; French Battalion surrounded in a circle.",
      forcesComm: "Four Chinese divisions (~25,000 soldiers).",
      loggedBy: "23rd Inf. Regt.", approvedBy: "Eighth Army",
      flags: ["USA", "FRA", "ROK", "PRC", "DPRK"],
      chartStart: 16.0, chartSpan: 1.6,
      prose: [
        "In January 1951, Chinese and North Korean soldiers captured Seoul again. A new American leader, General Matthew Ridgway, gave tired soldiers fresh confidence and told them to stop backing up.",
        "One month later at a village called Chipyong-ni, American and French soldiers formed a tight circle. Airplanes dropped supplies while they held off four Chinese divisions. It was a giant turning point!"
      ],
      nbFacts: [
        { k: "New Leader", v: "Gen. Matthew B. Ridgway" },
        { k: "Allied Team", v: "American &amp; French soldiers together" },
        { k: "Turning Point", v: "First time UN stopped a big PVA attack" }
      ],
      nbQuote: "“Stand strong together, and we can hold the line.”"
    },
    {
      id: "kw23",
      ref: "STORY 15 · MAR–APR 1951",
      title: "Winning Back Seoul &amp; MacArthur Leaves",
      shortTitle: "Seoul &amp; MacArthur",
      dateLabel: "Mar–Apr 1951",
      startDate: "07 MAR 1951", endDate: "11 APR 1951",
      phases: ["1951"], side: "un", major: true, layout: "parchment-left",
      streamer: "1ST UN COUNTEROFFENSIVE",
      lon: 127.73, lat: 37.88, cardPos: [918, 200],
      gallery: ["kw23"],
      film: "chineseEnter",
      photoCaption: "President Harry S. Truman and Gen. Douglas MacArthur meeting to discuss the Korean War.",
      reelBeats: [
        "March 1951: UN troops launch Operation Ripper and free Seoul for good.",
        "General MacArthur wants to attack China directly; President Truman disagrees.",
        "April 11, 1951: Truman replaces MacArthur to keep the war from spreading."
      ],
      location: "Seoul &amp; Washington, D.C.",
      command: "Pres. Truman &amp; Gen. Ridgway",
      outcome: "Seoul stays free; war stays limited",
      forcesUn: "UN &amp; South Korean armies led by Gen. Ridgway after April 1951.",
      forcesComm: "Chinese &amp; North Korean forces pulling back north.",
      loggedBy: "UNC Command", approvedBy: "White House",
      flags: ["USA", "ROK", "UK", "CAN", "UN", "PRC"],
      chartStart: 18.2, chartSpan: 1.2,
      prose: [
        "In March 1951, UN soldiers pushed north and won back Seoul for the fourth and final time. After changing hands so many times, the city was badly damaged.",
        "Soon after, President Harry S. Truman fired General Douglas MacArthur. MacArthur wanted to expand the war into China, but Truman worried that could start World War III. General Ridgway took over."
      ],
      nbFacts: [
        { k: "Seoul Freed", v: "March 14, 1951 (final time!)" },
        { k: "Big News", v: "President Truman fired Gen. MacArthur" },
        { k: "Reason", v: "Keep the war from growing into WWIII" }
      ],
      nbQuote: "“In the United States, the President makes the final call for the military.”"
    },
    {
      id: "kw14",
      ref: "STORY 16 · APRIL 1951",
      title: "Brave Stands at Imjin River &amp; Kapyong",
      shortTitle: "Imjin &amp; Kapyong",
      dateLabel: "22–25 Apr 1951",
      startDate: "22 APR 1951", endDate: "25 APR 1951",
      phases: ["1951"], side: "un", major: true, layout: "photo-left",
      streamer: "CCF SPRING OFFENSIVE 1951",
      lon: 126.92, lat: 37.96, cardPos: [386, 224],
      gallery: ["kw14"],
      film: "chineseEnter",
      photoCaption: "A U.S. tank moving up beside Australian soldiers defending the Kapyong valley, April 1951.",
      reelBeats: [
        "April 1951: 250,000 Chinese soldiers charge south trying to recapture Seoul.",
        "British soldiers hold a hilltop over the Imjin River for three days surrounded.",
        "Australian, Canadian &amp; New Zealand troops block the valley at Kapyong."
      ],
      location: "Imjin River &amp; Kapyong Valley",
      command: "British, Australian &amp; Canadian officers",
      outcome: "Seoul stayed safe from attack",
      forcesUn: "British Glosters, Australian, Canadian, New Zealand &amp; U.S. troops.",
      forcesComm: "Massive Chinese Spring Offensive attacking toward Seoul.",
      loggedBy: "29th Ind. Bde.", approvedBy: "1st Cwlth. Div.",
      flags: ["UK", "CAN", "AUS", "USA", "ROK", "PRC"],
      chartStart: 19.6, chartSpan: 0.85,
      prose: [
        "In April 1951, 250,000 Chinese soldiers attacked south toward Seoul. Standing right in their way were brave troops from Britain, Australia, Canada, and New Zealand.",
        "On a hill above the Imjin River, 650 British soldiers held off about 10,000 attackers for three days! Nearby at Kapyong, Australians and Canadians stopped another huge force, saving Seoul."
      ],
      nbFacts: [
        { k: "Hill 235", v: "650 British held off 10,000 troops" },
        { k: "Team Effort", v: "UK, Australia, Canada &amp; New Zealand" },
        { k: "Result", v: "Seoul was saved once again" }
      ],
      nbQuote: "“Soldiers from around the globe stood side by side to hold the valley.”"
    },
    {
      id: "kw24",
      ref: "STORY 17 · MAY 1951",
      title: "Big Guns at Soyang River",
      shortTitle: "Soyang River",
      dateLabel: "May 1951",
      startDate: "16 MAY 1951", endDate: "22 MAY 1951",
      phases: ["1951"], side: "un", major: false, layout: "parchment-left",
      lon: 128.05, lat: 38.05, cardPos: [924, 434],
      gallery: ["kw24"],
      film: "chineseEnter",
      photoCaption: "Big mobile U.S. cannons firing in support of UN troops north of Seoul, May 1951.",
      reelBeats: [
        "May 1951: A second big spring attack strikes the Soyang River hills.",
        "UN cannons fire five times more shells than usual to protect foot soldiers.",
        "Both sides dig deep trenches near the 38th parallel—the war stops moving fast."
      ],
      location: "Soyang River, east side",
      command: "Gen. James Van Fleet",
      outcome: "Strong trench line built near 38°N",
      forcesUn: "U.S. &amp; South Korean armies with heavy cannon support.",
      forcesComm: "Chinese &amp; North Korean armies (~175,000 soldiers).",
      loggedBy: "X Corps Arty.", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "NLD", "FRA", "PRC", "DPRK"],
      chartStart: 20.5, chartSpan: 0.9,
      prose: [
        "In May 1951, Chinese and North Korean troops tried one more big push along the Soyang River. General James Van Fleet answered with a thunderous wall of cannon fire to save his soldiers' lives.",
        "That battle ended the fast back-and-forth racing across Korea. From here on, both sides dug deep underground trenches near the middle of the country."
      ],
      nbFacts: [
        { k: "Big Change", v: "Moving war became trench warfare" },
        { k: "Strategy", v: "Use cannon shells to protect troops" },
        { k: "New Line", v: "Digging in near the 38th parallel" }
      ],
      nbQuote: "“Spend steel and shells to save the lives of our soldiers.” — Gen. Van Fleet"
    },
    {
      id: "kw16",
      ref: "STORY 18 · JUL–OCT 1951",
      title: "Peace Talks Begin at Panmunjom",
      shortTitle: "Peace Talks Begin",
      dateLabel: "Jul–Oct 1951",
      startDate: "10 JUL 1951", endDate: "25 OCT 1951",
      phases: ["1951", "1952"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 126.678, lat: 37.956, cardPos: [380, 444],
      gallery: ["kw16"],
      film: "windUp",
      photoCaption: "UN Admiral John C. Daniel talking with news reporters outside the peace-talk zone at Panmunjom.",
      reelBeats: [
        "July 1951: Both sides agree to meet and talk about ending the fighting.",
        "Meetings move to wooden huts inside a neutral zone at Panmunjom.",
        "One hard question—what happens to prisoners of war—keeps talks stuck for 18 months."
      ],
      location: "Kaesong &amp; Panmunjom",
      command: "Adm. C. Turner Joy &amp; Gen. Nam Il",
      outcome: "Talks stall over prisoner choices",
      forcesUn: "UN Command talking team (led by U.S. &amp; South Korea).",
      forcesComm: "North Korean &amp; Chinese talking team.",
      loggedBy: "UNC Truce Del.", approvedBy: "Washington",
      flags: ["UN", "USA", "ROK", "PRC", "DPRK"],
      chartStart: 22.3, chartSpan: 4.5,
      prose: [
        "In July 1951, both sides finally sat down to talk about stopping the war. Soon they moved the meetings to simple wooden huts in a neutral village called Panmunjom.",
        "They agreed quickly on where the border should be. Still, the talks dragged on for two full years because they argued over one big question: should prisoners of war get to choose whether to go home?"
      ],
      nbFacts: [
        { k: "How Long?", v: "575 meetings over 2 full years!" },
        { k: "Stuck Point", v: "Should prisoners choose where to go?" },
        { k: "Meeting Place", v: "Wooden huts at Panmunjom" }
      ],
      nbQuote: "“Leaders talked inside wooden huts while soldiers kept fighting in the hills.”"
    },
    {
      id: "kw15",
      ref: "STORY 19 · AUG–OCT 1951",
      title: "Bloody &amp; Heartbreak Ridge",
      shortTitle: "Heartbreak Ridge",
      dateLabel: "Aug–Oct 1951",
      startDate: "18 AUG 1951", endDate: "15 OCT 1951",
      phases: ["1951"], side: "un", major: true, layout: "photo-left",
      streamer: "UN SUMMER-FALL 1951",
      lon: 128.00, lat: 38.30, cardPos: [922, 316],
      gallery: ["kw15"],
      film: "thisIsKorea",
      photoCaption: "Rocky, tree-bare mountaintops during the exhausting autumn 1951 fight for Heartbreak Ridge.",
      reelBeats: [
        "August 1951: UN troops try to take high hills to make their line safer.",
        "American, French &amp; South Korean soldiers climb steep, muddy mountain ridges.",
        "The battle is so exhausting that reporters name the peak Heartbreak Ridge."
      ],
      location: "Steep hills north of Yanggu",
      command: "U.S. 2nd Infantry Division",
      outcome: "Hills captured, but at a very high cost",
      forcesUn: "U.S. 2nd Div., French, Dutch &amp; South Korean soldiers.",
      forcesComm: "North Korean defenders hiding in strong log-and-rock bunkers.",
      loggedBy: "2nd Inf. Div.", approvedBy: "X Corps",
      flags: ["USA", "FRA", "ROK", "NLD", "DPRK", "PRC"],
      chartStart: 23.5, chartSpan: 2.1,
      prose: [
        "While peace talks dragged on, soldiers still had to fight for high rocky hilltops. First came Bloody Ridge, and right next door was a steep seven-mile crest reporters named Heartbreak Ridge.",
        "Climbing uphill through rain and explosions, U.S., French, and South Korean troops finally won the peaks on October 15. Both sides lost thousands of soldiers just for a few miles of mountain."
      ],
      nbFacts: [
        { k: "Terrain", v: "Very steep rocky ridges" },
        { k: "Big Firepower", v: "Over 400,000 cannon shells fired" },
        { k: "Sad Name", v: "Named for how hard it was to climb" }
      ],
      nbQuote: "“One look at the scarred hills showed why soldiers called it Heartbreak.”"
    },

    /* --- 1952 (4 EVENTS) --- */
    {
      id: "kw25",
      ref: "STORY 20 · 1951–1952",
      title: "Jet Battles in 'MiG Alley'",
      shortTitle: "MiG Alley Air War",
      dateLabel: "1951–1952",
      startDate: "01 NOV 1951", endDate: "31 DEC 1952",
      phases: ["1952"], side: "un", major: true, layout: "photo-left",
      streamer: "KOREA AIR CAMPAIGN",
      lon: 124.85, lat: 40.15, cardPos: [380, 198],
      gallery: ["kw25"],
      film: "airForceStory",
      photoCaption: "U.S. F-86 Sabre jet fighters flying high over northwest Korea—the first big jet-vs-jet air war in history.",
      reelBeats: [
        "1951–1952: History’s first big battles between jet fighter planes happen here!",
        "Fast American F-86 Sabres duel agile Soviet-made MiG-15 jets near the Yalu River.",
        "UN pilots keep control of the sky so bombers and ground troops stay safer."
      ],
      location: "Skies near the Yalu River",
      command: "5th Air Force &amp; Soviet pilots",
      outcome: "UN kept control of the sky",
      forcesUn: "U.S., Australian &amp; South African jet pilots flying F-86 Sabres.",
      forcesComm: "Chinese, North Korean &amp; hidden Soviet pilots flying MiG-15 jets.",
      loggedBy: "5th Air Force", approvedBy: "FEAF HQ",
      flags: ["USA", "AUS", "UK", "USSR", "PRC", "DPRK"],
      chartStart: 27.0, chartSpan: 11.0,
      prose: [
        "The Korean War was the very first war with big jet-versus-jet battles in the sky! Over northwest Korea, nicknamed 'MiG Alley,' fast American F-86 Sabres clashed with sleek MiG-15 jets.",
        "Many of those MiG jets were secretly flown by experienced Soviet pilots. Even so, UN pilots controlled the skies, helping protect soldiers on the ground below."
      ],
      nbFacts: [
        { k: "Famous Jets", v: "F-86 Sabre vs. MiG-15" },
        { k: "How High?", v: "6 to 8 miles up in the sky!" },
        { k: "World First", v: "First major jet-fighter dogfights" }
      ],
      nbQuote: "“White vapor trails crisscrossed the sky as jets roared near the speed of sound.”"
    },
    {
      id: "kw18",
      ref: "STORY 21 · MAY–JUN 1952",
      title: "Trouble at Koje-do Prison Camp",
      shortTitle: "Koje-do Camp Crisis",
      dateLabel: "May–Jun 1952",
      startDate: "07 MAY 1952", endDate: "10 JUN 1952",
      phases: ["1952"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 128.62, lat: 34.88, cardPos: [924, 526],
      gallery: ["kw18"],
      film: "windUp",
      photoCaption: "Prisoner-of-war camp compounds in southern Korea holding thousands of captured soldiers in 1952.",
      reelBeats: [
        "1952: Over 130,000 captured enemy soldiers live on an island called Koje-do.",
        "Arguments inside the camp turn into riots—guards even lose their commander briefly!",
        "UN builds smaller, calmer camps so prisoners can safely share where they want to go."
      ],
      location: "Koje-do Island, South Korea",
      command: "Brig. Gen. Haydon Boatner",
      outcome: "Camps split into safer smaller areas",
      forcesUn: "U.S., South Korean, British, Canadian &amp; Greek guards.",
      forcesComm: "130,000+ North Korean &amp; Chinese prisoners with different views.",
      loggedBy: "UNC POW Cmd.", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "UK", "CAN", "PRC", "DPRK"],
      chartStart: 32.2, chartSpan: 1.3,
      prose: [
        "On a southern island called Koje-do, UN forces kept more than 130,000 captured North Korean and Chinese soldiers. Some prisoners wanted to return home, while others did not—and huge fights broke out inside the fences.",
        "In May 1952, prisoners even grabbed the camp leader for 78 hours! New leader General Boatner calmly split the big camp into smaller, safer groups to restore order."
      ],
      nbFacts: [
        { k: "How Many?", v: "Over 130,000 prisoners of war" },
        { k: "Big Crisis", v: "Camp leader held 78 hours" },
        { k: "Solution", v: "Smaller camps &amp; fair interviews" }
      ],
      nbQuote: "“Making sure prisoners were treated fairly became key to ending the war.”"
    },
    {
      id: "kw17",
      ref: "STORY 22 · OCT–NOV 1952",
      title: "Triangle Hill &amp; White Horse Hill",
      shortTitle: "Triangle &amp; White Horse",
      dateLabel: "Oct–Nov 1952",
      startDate: "06 OCT 1952", endDate: "25 NOV 1952",
      phases: ["1952"], side: "comm", major: false, layout: "photo-left",
      lon: 127.32, lat: 38.34, cardPos: [924, 338],
      gallery: ["kw17"],
      film: "thisIsKorea",
      photoCaption: "Muddy trenches and hills during the fierce autumn 1952 battle for Triangle Hill.",
      reelBeats: [
        "October 1952: South Korean troops defend White Horse Hill as it changes hands 24 times!",
        "Right next door, Triangle Hill sees 42 straight days of nonstop cannon fire.",
        "Neither side gains much ground—showing how stuck the war has become."
      ],
      location: "Central front hills",
      command: "Gen. Mark Clark &amp; Qin Jiwei",
      outcome: "Front line barely moved",
      forcesUn: "U.S. 7th Div., South Korean 2nd &amp; 9th Divs., Colombia &amp; Ethiopia.",
      forcesComm: "Chinese soldiers dug deep into mountain rock tunnels.",
      loggedBy: "IX Corps", approvedBy: "Eighth Army",
      flags: ["USA", "ROK", "COL", "ETH", "PRC"],
      chartStart: 37.2, chartSpan: 1.8,
      prose: [
        "In the fall of 1952, fighting in the central mountains was nonstop. White Horse Hill changed hands 24 times in just ten days before South Korea's 9th Division held on to stay!",
        "Nearby, the battle for Triangle Hill lasted 42 days. Both sides fired nearly 2 million cannon shells—shrinking the rocky hilltop itself—yet the front line barely moved."
      ],
      nbFacts: [
        { k: "Back &amp; Forth", v: "White Horse Hill switched 24 times!" },
        { k: "How Long?", v: "42 days of tunnel &amp; hill combat" },
        { k: "Shells Fired", v: "Nearly 2 million cannon shells" }
      ],
      nbQuote: "“Cannon fire changed the shape of the mountain itself.”"
    },
    {
      id: "kw26",
      ref: "STORY 23 · 1952–1953",
      title: "Guarding Old Baldy &amp; The Hook",
      shortTitle: "Old Baldy &amp; Hook",
      dateLabel: "1952–1953",
      startDate: "26 JUN 1952", endDate: "29 MAY 1953",
      phases: ["1952", "1953"], side: "un", major: false, layout: "parchment-left",
      lon: 126.98, lat: 38.22, cardPos: [380, 326],
      gallery: ["kw26"],
      film: "windUp",
      photoCaption: "An armored carrier bringing supplies to UN troops guarding bare western hilltops in 1952.",
      reelBeats: [
        "1952–1953: Small lookout hills guard the roads leading straight to Seoul.",
        "U.S., British, Canadian &amp; Colombian soldiers fight nighttime battles on Old Baldy.",
        "Defenders at The Hook push back wave after wave to keep Seoul protected."
      ],
      location: "Hills north of Seoul",
      command: "Commonwealth &amp; U.S. officers",
      outcome: "Roads to Seoul stayed guarded",
      forcesUn: "British Black Watch, U.S. Marines &amp; Army, Canadian &amp; Colombian troops.",
      forcesComm: "Chinese armies launching surprise nighttime raids.",
      loggedBy: "1st Cwlth. Div.", approvedBy: "I Corps",
      flags: ["UK", "USA", "COL", "CAN", "PRC"],
      chartStart: 35.0, chartSpan: 7.5,
      prose: [
        "Two bare hills north of Seoul—Old Baldy and The Hook—acted like watchtowers over the roads to the capital. So many shells hit Old Baldy that every tree disappeared!",
        "Soldiers from the United States, Britain, Canada, and Colombia teamed up in cold dark trenches, pushing back nighttime attacks to keep the main defense line safe."
      ],
      nbFacts: [
        { k: "Why 'Old Baldy'?", v: "Blasts stripped every tree off the top" },
        { k: "Many Countries", v: "U.S., UK, Canada &amp; Colombia" },
        { k: "Job", v: "Guard the roads heading to Seoul" }
      ],
      nbQuote: "“Sandbags, muddy trenches, and long quiet watches in the dark.”"
    },

    /* --- 1953 (3 EVENTS) --- */
    {
      id: "kw27",
      ref: "STORY 24 · APR–SEP 1953",
      title: "Prisoners Come Home (Little &amp; Big Switch)",
      shortTitle: "Prisoners Go Home",
      dateLabel: "Apr–Sep 1953",
      startDate: "20 APR 1953", endDate: "06 SEP 1953",
      phases: ["1953"], side: "diplomacy", major: false, layout: "parchment-left",
      lon: 126.78, lat: 37.86, cardPos: [380, 444],
      gallery: ["kw27"],
      film: "windUp",
      photoCaption: "An Australian commander smiling warmly as a freed prisoner steps back to safety in 1953.",
      reelBeats: [
        "April 1953: Sick and hurt prisoners are traded first in 'Operation Little Switch.'",
        "That kindness breaks the deadlock and helps both sides finish the truce.",
        "Later in summer, 'Operation Big Switch' sends over 88,000 prisoners home!"
      ],
      location: "Freedom Village, Munsan-ni",
      command: "UN &amp; Neutral Nations helpers",
      outcome: "Tens of thousands reunited with families",
      forcesUn: "UN doctors, Red Cross helpers &amp; freed Allied prisoners.",
      forcesComm: "Chinese &amp; North Korean swap teams and freed prisoners.",
      loggedBy: "UNC Medical", approvedBy: "Neutral Comm.",
      flags: ["UN", "USA", "ROK", "AUS", "UK", "PRC", "DPRK"],
      chartStart: 43.6, chartSpan: 5.0,
      prose: [
        "In April 1953, both sides agreed to trade sick and injured prisoners first. This was called Operation Little Switch, and it finally got peace talks moving again!",
        "After the truce began, Operation Big Switch sent more than 88,000 prisoners home across both sides. Crossing into 'Freedom Village' meant years of waiting were finally over."
      ],
      nbFacts: [
        { k: "Little Switch", v: "April 1953 (sick &amp; hurt traded first)" },
        { k: "Big Switch", v: "Aug–Sep 1953 (88,000+ traded)" },
        { k: "Welcome Spot", v: "Freedom Village, Munsan-ni" }
      ],
      nbQuote: "“After years behind fences, walking into Freedom Village felt like a new life.”"
    },
    {
      id: "kw19",
      ref: "STORY 25 · APR–JUL 1953",
      title: "Last Battles: Pork Chop Hill &amp; Kumsong",
      shortTitle: "Pork Chop &amp; Kumsong",
      dateLabel: "Apr–Jul 1953",
      startDate: "16 APR 1953", endDate: "20 JUL 1953",
      phases: ["1953"], side: "comm", major: true, layout: "photo-left",
      streamer: "KOREA SUMMER 1953",
      lon: 127.46, lat: 38.43, cardPos: [918, 294],
      gallery: ["kw19"],
      film: "airForceStory",
      photoCaption: "U.S. soldiers climbing trench slopes during the final battles of summer 1953.",
      reelBeats: [
        "Spring &amp; Summer 1953: Even as truce papers are almost ready, fighting flares up.",
        "U.S., Colombian &amp; Ethiopian soldiers clash over a crest named Pork Chop Hill.",
        "China's last big attack at Kumsong ends just one week before peace begins."
      ],
      location: "Pork Chop Hill &amp; Kumsong",
      command: "U.S. 7th Div. &amp; ROK II Corps",
      outcome: "Final border locked before truce",
      forcesUn: "U.S. 7th &amp; 45th Divs., South Korean, Colombian &amp; Ethiopian troops.",
      forcesComm: "Huge Chinese final push (~240,000 troops at Kumsong).",
      loggedBy: "Gen. M. Taylor", approvedBy: "UNC HQ",
      flags: ["USA", "ROK", "COL", "ETH", "PRC"],
      chartStart: 43.5, chartSpan: 3.2,
      prose: [
        "Even while leaders were almost finished writing the truce, fierce last battles broke out. Soldiers from the United States, Colombia, and Ethiopia fought over a small ridge shaped like a pork chop.",
        "On July 13, China launched the last big attack of the war at Kumsong. South Korean and UN troops steadied the line just seven days before the guns went quiet."
      ],
      nbFacts: [
        { k: "Last Big Battle", v: "Kumsong (July 13–20, 1953)" },
        { k: "Why Pork Chop?", v: "The hill looked like a pork chop" },
        { k: "Timing", v: "Ended just 7 days before truce!" }
      ],
      nbQuote: "“Both sides wanted the best spot on the map right before the fighting stopped.”"
    },
    {
      id: "kw20",
      ref: "STORY 26 · JULY 27, 1953",
      title: "The Truce Is Signed at Panmunjom",
      shortTitle: "Truce Signed!",
      dateLabel: "27 Jul 1953",
      startDate: "27 JUL 1953", endDate: "27 JUL 1953",
      phases: ["1953", "postwar"], side: "diplomacy", major: true, layout: "parchment-left",
      streamer: "ARMISTICE · 27 JUL 1953",
      lon: 126.678, lat: 37.956, cardPos: [380, 198],
      gallery: ["kw20", "gen_armistice"],
      film: "windUp",
      photoCaption: "Generals signing the Korean Armistice Agreement inside the truce hall on July 27, 1953.",
      reelBeats: [
        "July 27, 1953 · 10:00 a.m.: Generals sign the truce papers in complete silence.",
        "10:00 p.m.: All cannons and rifles stop after 3 years, 1 month, and 2 days.",
        "A 2.5-mile-wide safe zone called the DMZ divides Korea to this day."
      ],
      location: "Panmunjom, DMZ",
      command: "Gen. W.K. Harrison &amp; Gen. Nam Il",
      outcome: "Fighting stops &amp; DMZ created",
      forcesUn: "Signed for the 21 UN countries supporting South Korea.",
      forcesComm: "Signed for North Korea and China.",
      loggedBy: "UNC Command", approvedBy: "Pres. Eisenhower",
      flags: ["UN", "USA", "ROK", "UK", "PRC", "DPRK"],
      chartStart: 46.7, chartSpan: 0.9,
      prose: [
        "At 10:00 in the morning on July 27, 1953, generals sat across a table at Panmunjom and signed the Korean Armistice Agreement without saying a word. Twelve hours later, all shooting stopped.",
        "The agreement created a quiet border zone called the DMZ (Demilitarized Zone). It paused the war—though no official peace treaty has ever been signed."
      ],
      nbFacts: [
        { k: "Signed", v: "10:00 a.m., July 27, 1953" },
        { k: "Guns Quiet", v: "10:00 p.m. that same night" },
        { k: "War Length", v: "3 years, 1 month, 2 days" }
      ],
      nbQuote: "“After three long years, the hills finally grew quiet.”"
    },

    /* --- AFTER THE TRUCE --- */
    {
      id: "kw21",
      ref: "STORY 27 · 1951–TODAY",
      title: "Remembering Heroes at Busan UN Cemetery",
      shortTitle: "Busan UN Memorial",
      dateLabel: "1951–Today",
      startDate: "18 JAN 1951", endDate: "TODAY",
      phases: ["postwar"], side: "diplomacy", major: true, layout: "photo-left",
      lon: 129.09, lat: 35.13, cardPos: [922, 490],
      gallery: ["kw21"],
      film: "windUp",
      photoCaption: "The peaceful United Nations Memorial Cemetery in Busan—the only UN military cemetery on Earth.",
      reelBeats: [
        "Opened in January 1951 in Busan to honor soldiers from around the world.",
        "More than 2,300 service members from 11 nations rest here peacefully.",
        "Other memorials stand in Hawaii and Washington, D.C. so no one is forgotten."
      ],
      location: "Busan, South Korea",
      command: "UN &amp; ABMC caretakers",
      outcome: "A lasting place of honor and peace",
      forcesUn: "Honors all 21 UN countries and the U.S. Korean War Monument (2013).",
      forcesComm: "Reminds visitors of the huge cost of war on every single country.",
      loggedBy: "ABMC Curator", approvedBy: "UN Command",
      flags: ["UN", "USA", "ROK", "UK", "CAN", "TUR", "AUS", "FRA"],
      chartStart: 51.8, chartSpan: 4.0,
      prose: [
        "The United Nations Memorial Cemetery in Busan, South Korea, is the only UN cemetery in the whole world. More than 2,300 soldiers from 11 different countries rest peacefully beneath its waving flags.",
        "Other memorials in Hawaii and Washington, D.C. bear the names of Americans and Koreans who gave their lives—reminding us never to forget them."
      ],
      nbFacts: [
        { k: "UN Graves", v: "2,300+ heroes from 11 countries" },
        { k: "U.S. Lost", v: "36,574 Americans died" },
        { k: "Memorials", v: "Busan · Hawaii · Washington, D.C." }
      ],
      nbQuote: "“Freedom is not free—we remember those who helped strangers far from home.”"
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
    PRC: { name: "China", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#de2910"/><polygon points="8,4.5 9.3,8.5 13.5,8.5 10.1,10.9 11.4,14.8 8,12.4 4.6,14.8 5.9,10.9 2.5,8.5 6.7,8.5" fill="#ffde00"/><g fill="#ffde00"><circle cx="16.5" cy="4" r="1.2"/><circle cx="19" cy="7.2" r="1.2"/><circle cx="19" cy="11.2" r="1.2"/><circle cx="16.5" cy="14.2" r="1.2"/></g></svg>` },
    USSR:{ name: "Soviet Union", svg: `<svg viewBox="0 0 44 28"><rect width="44" height="28" fill="#cc0000"/><circle cx="10" cy="9" r="3.6" fill="none" stroke="#ffd700" stroke-width="1.3"/><line x1="7" y1="12" x2="12.8" y2="6.2" stroke="#ffd700" stroke-width="1.4"/><polygon points="10,2.5 10.8,4.6 13,4.6 11.2,5.8 11.8,7.8 10,6.6 8.2,7.8 8.8,5.8 7,4.6 9.2,4.6" fill="#ffd700"/></svg>` }
  },

  casualties: {
    un: [
      { label: "South Korea (Soldiers Lost or Missing)", val: "~162,400", pct: 26 },
      { label: "United States (Soldiers Died or Missing)", val: "36,574", pct: 6 },
      { label: "19 Other UN Countries Combined", val: "~4,100", pct: 2 },
      { label: "United States (Soldiers Hurt)", val: "103,284", pct: 17 }
    ],
    comm: [
      { label: "North Korea (Estimated Soldiers Lost)", val: "~385,000–408,000", pct: 65 },
      { label: "China (Estimated Soldiers Lost)", val: "~198,000–400,000", pct: 52 },
      { label: "Soviet Union (Pilots &amp; Advisors)", val: "299", pct: 1 }
    ],
    civ: [
      { label: "Korean Everyday People (North &amp; South)", val: "1.6M–3.0M", pct: 100 }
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
      { label: "Today", yearStart: null }
    );
    return cols;
  }
};
