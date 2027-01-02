/* ==========================================================================
   KOREAN WAR TIMELINE EXPERIENCE — 5TH-GRADE READABLE DATASET (27 EVENTS)
   Written in clear, vivid, age-appropriate language (short sentences,
   plain words, jargon explained) while preserving full historical accuracy.
   24 unique events strictly inside 1950–1953 + 2 Pre-War + 1 Post-Armistice.
   ========================================================================== */

window.KW_DATA = {
  /* Curated Short, Upper-Elementary-Friendly YouTube Videos (oEmbed-verified) */
  videos: {
    historyHoppers: {
      title: "The Korean War Explained for Kids",
      channel: "History Hoppers · For Kids",
      url: "https://www.youtube.com/watch?v=qfXQ83Quuw4"
    },
    simpleHistory: {
      title: "The Korean War (1950–53)",
      channel: "Simple History · Animated",
      url: "https://www.youtube.com/watch?v=yxaegqvl4aE"
    },
    koreanBrief: {
      title: "History Brief: The Korean Conflict",
      channel: "Reading Through History · Classroom",
      url: "https://www.youtube.com/watch?v=3lD-IuPURWM"
    },
    threeMin: {
      title: "Korean War | 3 Minute History",
      channel: "Jabzy · Short Overview",
      url: "https://www.youtube.com/watch?v=n-yRq8ewm_k"
    },
    sixtySec: {
      title: "The Korean War Explained in 60 Seconds",
      channel: "BFBS Creative · 1 Minute",
      url: "https://www.youtube.com/watch?v=jvxsfK92tPc"
    },
    whyDivided: {
      title: "Why Is Korea Divided?",
      channel: "Outer Side · Easy Explainer",
      url: "https://www.youtube.com/watch?v=EP0JDYyJXK4"
    },
    learnBrightNK: {
      title: "All about North Korea for Kids",
      channel: "Learn Bright · Elementary",
      url: "https://www.youtube.com/watch?v=hqqVUjERjRU"
    },
    battleOsan: {
      title: "Battle of Osan",
      channel: "Daily Dose Documentary · Short",
      url: "https://www.youtube.com/watch?v=NB8l7CBF4Uo"
    },
    battleInchon: {
      title: "Battle of Inchon (Inch'ŏn) of the Korean War",
      channel: "Daily Dose Documentary · Short",
      url: "https://www.youtube.com/watch?v=rh3cY5D1reM"
    },
    inchonLandings: {
      title: "Inchon Landings of the Korean War",
      channel: "Pritzker Military Museum · Short",
      url: "https://www.youtube.com/watch?v=-o7iJWUlheA"
    },
    causesChina: {
      title: "Korean War: Causes, Sides &amp; China",
      channel: "Daily Dose Documentary · Short",
      url: "https://www.youtube.com/watch?v=4l_JswCMki0"
    },
    airCampaign: {
      title: "The Forgotten Air Campaign: Korea, 1950",
      channel: "The History Guy · Short Story",
      url: "https://www.youtube.com/watch?v=hIsIyUlDeeQ"
    },
    memorialWalk: {
      title: "Korean War Veterans Memorial Walkthrough",
      channel: "Korean War Veterans Memorial · Tour",
      url: "https://www.youtube.com/watch?v=dcgtN0iiQ6I"
    },
    southKoreaKids: {
      title: "Learn About South Korea for Kids!",
      channel: "Kids Around The Map · Elementary",
      url: "https://www.youtube.com/watch?v=vrekjA5qc1I"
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
        { side: "comm", pts: [[126.15,38.55],[126.25,37.95],[126.48,37.35],[126.72,36.85]] },
        { side: "comm", pts: [[127.45,38.50],[127.58,37.85],[127.62,37.20],[127.55,36.68]] },
        { side: "comm", pts: [[128.45,38.45],[128.72,37.80],[128.92,37.20],[128.75,36.78]] }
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
        { side: "un", pts: [[124.20,36.55],[124.92,36.92],[125.70,37.20],[126.35,37.36]] },
        { side: "un", pts: [[128.25,35.85],[127.62,36.22],[127.08,36.68],[126.82,37.18]] },
        { side: "un", pts: [[129.32,36.18],[129.22,36.82],[128.95,37.42]] }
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
        { side: "un", pts: [[126.15,37.75],[125.35,38.35],[125.12,39.05],[125.42,39.72]] },
        { side: "un", pts: [[127.92,38.48],[128.08,39.22],[128.25,40.05],[128.88,40.82]] },
        { side: "comm", pts: [[124.30,40.68],[124.95,40.25],[125.55,39.82]] },
        { side: "comm", pts: [[126.25,41.45],[126.58,40.98],[126.82,40.58]] }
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
        { side: "comm", pts: [[125.30,39.32],[125.72,38.52],[126.35,37.78],[126.62,37.18]] },
        { side: "comm", pts: [[127.18,39.42],[127.58,38.62],[127.85,37.88],[127.95,37.25]] },
        { side: "un", dashed: true, pts: [[128.02,39.80],[129.10,39.25],[129.98,37.82],[129.94,36.25],[129.42,35.22]] }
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
        { side: "un", pts: [[126.42,36.98],[126.18,37.48],[126.26,38.02]] },
        { side: "un", pts: [[128.32,37.25],[128.48,37.78],[128.40,38.32]] }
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
        { side: "comm", pts: [[127.38,39.35],[127.52,38.92],[127.64,38.54]] },
        { side: "un", pts: [[127.85,37.32],[127.95,37.76],[127.88,38.16]] }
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
      arrows: [
        { side: "comm", pts: [[128.18,39.32],[128.08,38.82],[127.86,38.45]] },
        { side: "un", pts: [[127.15,37.28],[127.30,37.72],[127.42,38.08]] }
      ]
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
    },
    {
      id: "today",
      buttonHtml: "Korea Today",
      shortLabel: "Korea Today",
      eyebrow: "KOREA TODAY",
      legendYear: "TODAY",
      legendSub: "TWO KOREAS",
      isTextYear: true,
      bannerTitle: "Korea Today: Divided by the DMZ",
      bannerSub: "One peninsula, two very different ways of life separated since 1953",
      dimLegend: false,
      chartBg: "chart_1953",
      chartScrollCol: 53,
      hasIntroModal: true,
      intro: {
        eyebrow: "KOREA TODAY · OVER 70 YEARS LATER",
        title: "One Peninsula, Two Very Different Countries",
        paragraphs: [
          "More than 70 years after the 1953 truce stopped the fighting, Korea is still split in half along the DMZ (Demilitarized Zone). No final peace treaty has ever been signed.",
          "Click the three cards in this chapter to compare what life is like at the guarded DMZ border, in North Korea, and in South Korea today.",
          "Even though people on both sides share the same language, food, and long history, their daily lives, freedoms, and opportunities look completely different."
        ],
        stats: [
          { val: "155 mi", lbl: "Guarded DMZ Border" },
          { val: "26M", lbl: "People in North Korea" },
          { val: "51M+", lbl: "People in South Korea" }
        ]
      },
      commPolys: [[[120,45],[133,45],[133,38.64],[128.38,38.62],[128.08,38.36],[127.76,38.30],[127.45,38.34],[127.18,38.28],[126.92,38.12],[126.68,37.95],[126.45,37.82],[126.18,37.76],[120,37.76]]],
      unPolys: [[[120,37.76],[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62],[133,38.64],[133,31],[120,31]]],
      frontline: [[126.18,37.76],[126.45,37.82],[126.68,37.95],[126.92,38.12],[127.18,38.28],[127.45,38.34],[127.76,38.30],[128.08,38.36],[128.38,38.62]],
      isDmz: true,
      baseOpacity: 0.72,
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
      gallery: ["kw01", "kw01_g2", "kw01_g3"],
      galleryCaptions: ["U.S. and Japanese officials sit across a long table inside a Seoul hall in September 1945 as Japan signs its surrender in Korea.", "Korean leaders gather in December 1945 to plan a new independent nation after decades of Japanese rule ended.", "Dr. Syngman Rhee (front center), who became South Korea's first president, poses with Korean and American companions in front of train engine #1610."],
      video: "whyDivided",
      photoCaption: "U.S. and Japanese officials sit across a long table inside a Seoul hall in September 1945 as Japan signs its surrender in Korea.",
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
      gallery: ["kw02", "gen_splash", "kw02_g2", "kw02_g3"],
      galleryCaptions: ["A Soviet-built T-34 tank marked '213' sits decorated with branches—North Korea received more than 150 heavy tanks like this before invading.", "Two American soldiers wearing steel helmets look out over misty Korean mountain ridges, illustrating the tense calm before the war began. (Illustration)", "This restored thatched-roof farmhouse is remembered in North Korea as the birthplace of Kim Il-sung, the country's first leader.", "Young Kim Il-sung poses smiling with his wife and young son—the beginning of the ruling family that still governs North Korea today."],
      video: "learnBrightNK",
      photoCaption: "A Soviet-built T-34 tank marked '213' sits decorated with branches—North Korea received more than 150 heavy tanks like this before invading.",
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
      lon: 126.978, lat: 37.566, cardPos: [400, 250],
      gallery: ["kw03", "gen_seoul", "kw03_g2", "kw03_g3"],
      galleryCaptions: ["South Korean soldiers stand behind a towed anti-tank cannon beside a truck flying the South Korean flag during the early days of fighting.", "Soldiers rush past burning brick buildings and smoke on a wrecked street in Seoul during the June 1950 invasion. (Illustration)", "Rows of soldiers crowd into the back of open Army trucks rolling down a tree-lined Korean road to stop the sudden northern attack.", "Three bundled-up soldiers guard a rocky hillside behind bushes and sandbags with a machine gun aimed down the slope."],
      video: "historyHoppers",
      photoCaption: "South Korean soldiers stand behind a towed anti-tank cannon beside a truck flying the South Korean flag during the early days of fighting.",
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
      lon: 127.07, lat: 37.15, cardPos: [880, 360],
      gallery: ["kw04", "kw04_g2", "kw04_g3"],
      galleryCaptions: ["Two U.S. Army soldiers team up to aim a bazooka rocket launcher—one aims while the other loads—trying to stop heavy enemy tanks.", "Soldiers of Task Force Smith march past a wooden Korean train station carrying heavy packs on their way to meet the advancing army.", "American jeeps and equipment are parked flat on wooden railroad cars under a station roof, waiting to be hauled south."],
      video: "battleOsan",
      photoCaption: "Two U.S. Army soldiers team up to aim a bazooka rocket launcher—one aims while the other loads—trying to stop heavy enemy tanks.",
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
      gallery: ["kw05", "kw05_g2", "kw05_g3"],
      galleryCaptions: ["A soldier stands beside a knocked-out T-34 tank; white chalk on its turret reads that it was destroyed on July 20, 1950, under Gen. William Dean.", "A silver U.S. B-29 bomber flies high above thick white clouds while dropping a row of bombs toward supply targets below.", "A twin-boom C-119 Flying Boxcar flies over mountain ridges as dozens of supply parachutes drift down to troops fighting on the ground."],
      video: "threeMin",
      photoCaption: "A soldier stands beside a knocked-out T-34 tank; white chalk on its turret reads that it was destroyed on July 20, 1950, under Gen. William Dean.",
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
      gallery: ["kw06", "gen_pusan", "kw06_g2", "kw06_g3"],
      galleryCaptions: ["Shirtless U.S. artillerymen work together on a steep rocky ridge, firing a heavy cannon over the hills guarding the Pusan Perimeter.", "An American tank and soldiers crouched in trenches watch over a curving Korean river and terraced rice fields near the Naktong line. (Illustration)", "The huge aircraft carrier USS Philippine Sea cuts through white sea spray with its deck crowded with warplanes ready to launch over Korea.", "Chaplain Maj. Gen. Roy H. Parker talks gently with a young Korean boy sitting by the dirt road outside an Army tent."],
      video: "simpleHistory",
      photoCaption: "Shirtless U.S. artillerymen work together on a steep rocky ridge, firing a heavy cannon over the hills guarding the Pusan Perimeter.",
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
      lon: 126.705, lat: 37.456, cardPos: [380, 378],
      gallery: ["kw07", "gen_inchon", "kw07_g2", "kw07_g3"],
      galleryCaptions: ["Crowded American troops wait inside a steel landing boat as it heads toward the misty Inchon shore behind two tall climbing ladders.", "Marines climb wooden ladders up a tall concrete seawall as landing boats smoke across the harbor during the Inchon invasion. (Illustration)", "Hundreds of soldiers of the 31st Infantry stand shoulder-to-shoulder on the deck of a ship sailing into Inchon harbor.", "U.S. Marines march down a village street while local Korean residents and children watch from the side of the road."],
      video: "battleInchon",
      photoCaption: "Crowded American troops wait inside a steel landing boat as it heads toward the misty Inchon shore behind two tall climbing ladders.",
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
      lon: 126.978, lat: 37.566, cardPos: [440, 190],
      gallery: ["kw08", "kw08_g2", "kw08_g3"],
      galleryCaptions: ["Two U.S. Marines take cover behind a sandbag wall beside damaged city buildings as one aims his rifle down a Seoul street.", "A lone Marine peeks cautiously around the corner of a brick wall along a quiet, debris-covered alley in Seoul.", "U.S. Marines raise the American flag beside a traditional Korean tile-roofed building after fighting their way into the capital city."],
      video: "inchonLandings",
      photoCaption: "Two U.S. Marines take cover behind a sandbag wall beside damaged city buildings as one aims his rifle down a Seoul street.",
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
      lon: 125.762, lat: 39.039, cardPos: [376, 358],
      gallery: ["kw09", "kw09_g2", "kw09_g3"],
      galleryCaptions: ["U.S. soldiers crouch behind wooden storefronts near train tracks, carefully watching down the street during the drive toward Pyongyang.", "Soldiers of the 3rd Ranger Company spread out across a flat harvested field with friendly tanks lined up behind them in the distance.", "A squad of Army Rangers pauses together on a muddy field beside a steep Korean hill while moving forward during the campaign."],
      video: "sixtySec",
      photoCaption: "U.S. soldiers crouch behind wooden storefronts near train tracks, carefully watching down the street during the drive toward Pyongyang.",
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
      lon: 127.44, lat: 39.15, cardPos: [906, 342],
      gallery: ["kw22", "kw22_g2", "kw22_g3"],
      galleryCaptions: ["The battleship USS Missouri sails through choppy dark waves off Korea, carrying giant main guns that shelled enemy coastal railroads.", "A towering column of black smoke and dirt erupts near the harbor and buildings of Wonsan during heavy naval and air strikes.", "The 16-inch guns of the battleship USS Iowa unleash a huge fireball and cloud of smoke aimed at enemy targets along the Korean coast."],
      video: "simpleHistory",
      photoCaption: "The battleship USS Missouri sails through choppy dark waves off Korea, carrying giant main guns that shelled enemy coastal railroads.",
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
      gallery: ["kw11", "kw11_g2", "kw11_g3"],
      galleryCaptions: ["A soldier stands next to a canvas-covered supply truck and piled cargo along a dusty road during the bitter retreat from northern Korea.", "Three U.S. soldiers lie flat behind a rocky mound, scanning the trees as a teammate aims a belt-fed machine gun down the hill.", "Soldiers of the Turkish Brigade stand neatly in formation beneath a large waving Turkish flag in the hills of Korea."],
      video: "causesChina",
      photoCaption: "A soldier stands next to a canvas-covered supply truck and piled cargo along a dusty road during the bitter retreat from northern Korea.",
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
      lon: 127.20, lat: 40.50, cardPos: [894, 174],
      gallery: ["kw10", "gen_chosin", "kw10_g2", "kw10_g3"],
      galleryCaptions: ["A long single-file line of heavily bundled Marines marches along a steep, snow-covered mountain road cut into the rocky cliffs at Chosin.", "Cold, heavily coated soldiers trek beside a frozen mountain lake and snowy pines on their long fighting march to the sea. (Illustration)", "This aerial photo shows the steep mountain pipeline at Funchilin Pass near the Chosin Reservoir, with an inset of the vital cliffside bridge.", "Marines walk past a Patton tank rolling across a wide snowy plain under winter skies during the frozen Chosin campaign."],
      video: "causesChina",
      photoCaption: "A long single-file line of heavily bundled Marines marches along a steep, snow-covered mountain road cut into the rocky cliffs at Chosin.",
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
      gallery: ["kw12", "kw12_g2", "kw12_g3"],
      galleryCaptions: ["A giant explosion of smoke and debris erupts over Hungnam harbor behind a U.S. Navy ship so enemy forces could not use the port.", "Soldiers crowd onto the back of a speeding tank climbing a dirt crest to guard river crossings during the winter retreat.", "An American artillery crew works fast—one soldier lifting a brass shell—to fire a 105-mm cannon supporting retreating troops."],
      video: "historyHoppers",
      photoCaption: "A giant explosion of smoke and debris erupts over Hungnam harbor behind a U.S. Navy ship so enemy forces could not use the port.",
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
      gallery: ["kw13", "kw13_g2", "kw13_g3"],
      galleryCaptions: ["Two soldiers kneel behind a rocky ridge operating a heavy Vickers machine gun aimed out across the dry brush around Chipyong-ni.", "Col. Paul L. Freeman Jr., shown here later as a four-star general, led the 23rd Infantry Regiment during the stand at Chipyong-ni.", "Two U.S. soldiers take aim through tall grass with a powerful M20 'Superbazooka' used to stop enemy tanks at close range."],
      video: "koreanBrief",
      photoCaption: "Two soldiers kneel behind a rocky ridge operating a heavy Vickers machine gun aimed out across the dry brush around Chipyong-ni.",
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
      lon: 127.73, lat: 37.88, cardPos: [890, 194],
      gallery: ["kw23", "kw23_g2", "kw23_g3"],
      galleryCaptions: ["President Harry Truman (left) shakes hands warmly with Gen. Douglas MacArthur during their famous meeting before they disagreed over the war.", "Gen. Matthew Ridgway, shown in dress uniform, took charge of UN troops in late 1950 and helped rebuild soldiers' courage and fighting spirit.", "A long line of UN infantry soldiers walks beside a train track and through a tall grassy field during the spring push north."],
      video: "simpleHistory",
      photoCaption: "President Harry Truman (left) shakes hands warmly with Gen. Douglas MacArthur during their famous meeting before they disagreed over the war.",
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
      lon: 126.92, lat: 37.96, cardPos: [378, 224],
      gallery: ["kw14", "kw14_g2", "kw14_g3"],
      galleryCaptions: ["A U.S. tank climbs a rough dirt slope beneath bare trees and tall Korean hills as soldiers follow close behind on foot.", "This battle map tracks the shifting frontlines across central Korea during the huge April 1951 spring offensive.", "Red arrows on this historical map show where Chinese forces attacked south toward Seoul and the Imjin River in late April 1951."],
      video: "threeMin",
      photoCaption: "A U.S. tank climbs a rough dirt slope beneath bare trees and tall Korean hills as soldiers follow close behind on foot.",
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
      lon: 128.05, lat: 38.05, cardPos: [886, 496],
      gallery: ["kw24", "kw24_g2", "kw24_g3"],
      galleryCaptions: ["Heavy artillery guns blast huge bright flashes and smoke into the twilight sky while soldiers shield their ears along the mountain line.", "An artillery crew stands around a smoking 105-mm howitzer barrel after firing across the Korean valleys.", "Four soldiers work as a fast gun team with a neat row of pointed artillery shells lined up on the ground beside them."],
      video: "simpleHistory",
      photoCaption: "Heavy artillery guns blast huge bright flashes and smoke into the twilight sky while soldiers shield their ears along the mountain line.",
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
      lon: 126.678, lat: 37.956, cardPos: [378, 434],
      gallery: ["kw16", "kw16_g2", "kw16_g3"],
      galleryCaptions: ["Admiral C. Turner Joy (wearing the white naval cap) talks with UN officers outside a white truce building as peace talks get underway.", "This wide wooden building at Panmunjom now serves as a museum displaying the history of the long Korean armistice negotiations.", "Two UN officers hold open a map together beside a canvas tent to compare lines during the armistice talks."],
      video: "whyDivided",
      photoCaption: "Admiral C. Turner Joy (wearing the white naval cap) talks with UN officers outside a white truce building as peace talks get underway.",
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
      lon: 128.00, lat: 38.30, cardPos: [1050, 346],
      gallery: ["kw15", "kw15_g2", "kw15_g3"],
      galleryCaptions: ["An aerial photo looks across the sharp, shadowy mountain ridges around Heartbreak Ridge—showing how steep and hard it was to climb.", "A smoke puff blasts from a 105-mm howitzer fired from behind stacked sandbags nestled deep inside a Korean valley.", "Doctors, medics, and a pilot gather around a bubble-nosed H-13 rescue helicopter and ambulance tent at the 8225th MASH hospital."],
      video: "koreanBrief",
      photoCaption: "An aerial photo looks across the sharp, shadowy mountain ridges around Heartbreak Ridge—showing how steep and hard it was to climb.",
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
      lon: 124.85, lat: 40.15, cardPos: [368, 134],
      gallery: ["kw25", "kw25_g2", "kw25_g3"],
      galleryCaptions: ["A long line of silver enemy MiG-15 fighter jets sits parked nose-to-tail along the grassy edge of an airfield.", "A South Korean Air Force F-86F Sabre jet—the fast swept-wing fighter that battled MiG-15s—is preserved on outdoor display.", "A nimble Bell H-13 helicopter hovers right over a parked C-46 transport plane on a Korean airstrip in 1952, showing air power beyond dogfights."],
      video: "airCampaign",
      photoCaption: "A long line of silver enemy MiG-15 fighter jets sits parked nose-to-tail along the grassy edge of an airfield.",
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
      lon: 128.62, lat: 34.88, cardPos: [924, 514],
      gallery: ["kw18", "kw18_g2", "kw18_g3"],
      galleryCaptions: ["Hundreds of captured North Korean and Chinese soldiers sit crowded together in rows inside a fenced Korean War prison camp.", "Two Korean Army officers stand side-by-side in front of a large dark canvas tent surrounded by fresh mountain snow.", "Soldiers from the 3rd Battalion, 19th Infantry hike single-file along a narrow, snowy mountaintop ridge high above the valleys."],
      video: "koreanBrief",
      photoCaption: "Hundreds of captured North Korean and Chinese soldiers sit crowded together in rows inside a fenced Korean War prison camp.",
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
      lon: 127.32, lat: 38.34, cardPos: [934, 326],
      gallery: ["kw17", "kw17_g2", "kw17_g3"],
      galleryCaptions: ["Two enemy soldiers raise their hands in surrender as U.S. soldiers guard the rocky doorway of a mountainside bunker.", "Chinese commander Peng Dehuai (second from left) poses with fellow military leaders and Soviet leader Nikita Khrushchev (far right).", "Four soldiers work together in bright sunlight as one slides a long heavy artillery shell into the open breech of a cannon."],
      video: "threeMin",
      photoCaption: "Two enemy soldiers raise their hands in surrender as U.S. soldiers guard the rocky doorway of a mountainside bunker.",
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
      lon: 126.98, lat: 38.22, cardPos: [438, 286],
      gallery: ["kw26", "kw26_g2", "kw26_g3"],
      galleryCaptions: ["American soldiers stand beside an armored tracked vehicle while helping a tired comrade or prisoner down to safety.", "An armored M39 carrier hauls a huge stack of cut wooden logs up a steep hillside so soldiers can reinforce their bunker roofs.", "This aerial photo from March 1953 shows the bare, crater-covered crest of Old Baldy after months of fierce hilltop fighting."],
      video: "simpleHistory",
      photoCaption: "American soldiers stand beside an armored tracked vehicle while helping a tired comrade or prisoner down to safety.",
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
      lon: 126.78, lat: 37.86, cardPos: [382, 444],
      gallery: ["kw27", "kw27_g2", "kw27_g3"],
      galleryCaptions: ["Three Commonwealth soldiers wearing wide-brimmed slouch hats pause together outside a canvas army tent during the war.", "Truce negotiation tents sit peacefully beneath a dark storm cloud and bright rainbow near Panmunjom.", "A long Army truck carries North Korean prisoners down a road scattered with discarded boots and gear during the 1953 prisoner transfer."],
      video: "koreanBrief",
      photoCaption: "Three Commonwealth soldiers wearing wide-brimmed slouch hats pause together outside a canvas army tent during the war.",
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
      lon: 127.46, lat: 38.43, cardPos: [924, 294],
      gallery: ["kw19", "kw19_g2", "kw19_g3"],
      galleryCaptions: ["This dramatic drawing portrays soldiers firing rifles from behind a stone wall while medics hurry to help a hurt friend on a rocky slope.", "Gen. Maxwell D. Taylor, shown here in an airborne helmet and parachute harness, commanded the U.S. Eighth Army during the 1953 battles.", "An artillery crew aims a 105-mm cannon high into the air to lob shells over the steep mountains behind sandbag piles."],
      video: "sixtySec",
      photoCaption: "This dramatic drawing portrays soldiers firing rifles from behind a stone wall while medics hurry to help a hurt friend on a rocky slope.",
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
      lon: 126.678, lat: 37.956, cardPos: [378, 134],
      gallery: ["kw20", "gen_armistice", "kw20_g2", "kw20_g3"],
      galleryCaptions: ["UN leader Gen. William K. Harrison sits at the center signing copies of the Korean Armistice Agreement while officers look on intently.", "Soldiers wait neatly in rows outside open-sided canvas truce pavilions nestled beneath green Korean hills on signing day. (Illustration)", "Six senior UN Army, Navy, and Air Force leaders stand side-by-side outside the negotiation tents at Panmunjom.", "Gen. Mark W. Clark (far left) signs the Korean Armistice Agreement inside the truce hall on July 27, 1953, ending three years of fighting."],
      video: "whyDivided",
      photoCaption: "UN leader Gen. William K. Harrison sits at the center signing copies of the Korean Armistice Agreement while officers look on intently.",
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
      gallery: ["kw21", "kw21_g2", "kw21_g3"],
      galleryCaptions: ["Neat rows of white markers stretch across the green lawn of the UN Memorial Cemetery in Busan with tall city apartments rising behind it.", "From straight above, the Korean War Veterans Memorial in Washington, D.C. forms a pointed triangle leading to the round Pool of Remembrance.", "A veteran and honor guard member place a colorful wreath beside American and UN flags during the July 27 armistice remembrance ceremony."],
      video: "memorialWalk",
      photoCaption: "Neat rows of white markers stretch across the green lawn of the UN Memorial Cemetery in Busan with tall city apartments rising behind it.",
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
    },

    /* --- KOREA TODAY (3 EVENTS) --- */
    {
      id: "kw28",
      ref: "STORY 28 · KOREA TODAY",
      title: "Life at the DMZ: Soldiers Face to Face",
      shortTitle: "Life at the DMZ",
      dateLabel: "Today",
      startDate: "27 JUL 1953", endDate: "TODAY",
      phases: ["today"], side: "diplomacy", major: true, layout: "photo-left",
      lon: 126.678, lat: 37.956, cardPos: [396, 408],
      gallery: ["kw28", "kw28_night", "kw28_g2"],
      galleryCaptions: ["At Panmunjom's Joint Security Area, South Korean and U.S. soldiers stand guard between blue huts facing North Korean soldiers just steps away.", "From the International Space Station, NASA astronauts captured bright lights glowing across South Korea beside nearly dark North Korea.", "Blue-roofed apartment buildings stand inside Kijong-dong, North Korea's quiet village visible right across the grassy DMZ border."],
      video: "whyDivided",
      photoCaption: "At Panmunjom's Joint Security Area, South Korean and U.S. soldiers stand guard between blue huts facing North Korean soldiers just steps away.",
      location: "Panmunjom (JSA) &amp; the DMZ",
      command: "UN Command &amp; both Koreas",
      outcome: "Tense border, surprising wildlife refuge",
      forcesUnLabel: "South Korea &amp; UN Side",
      forcesCommLabel: "North Korea Side",
      forcesUn: "South Korean &amp; U.S. soldiers watch carefully from the south side of the blue meeting huts.",
      forcesComm: "North Korean soldiers guard the north side just steps away behind the concrete border curb.",
      loggedBy: "DMZ Observers", approvedBy: "UN Command",
      flags: ["UN", "ROK", "USA", "DPRK"],
      chartStart: 56.0, chartSpan: 1.85,
      prose: [
        "The DMZ (Demilitarized Zone) is a 2.5-mile-wide, 155-mile-long strip of land that still separates North and South Korea today. Because no final peace treaty has been signed, the border is heavily guarded.",
        "Inside the special meeting spot called Panmunjom, soldiers from both sides stand only a few feet apart across a thin concrete line. Both armies keep watch day and night, while leaders sometimes meet in the blue huts to talk.",
        "Here is a surprise: because ordinary people cannot enter most of the DMZ, nature took over! Rare red-crowned cranes, deer, and wild animals now live peacefully in the quiet zone between the fences."
      ],
      nbFacts: [
        { k: "Size", v: "155 miles long · 2.5 miles wide" },
        { k: "Special Spot", v: "Panmunjom blue meeting huts" },
        { k: "Fun Fact", v: "Safe home for rare cranes &amp; deer!" }
      ],
      nbQuote: "“Two sides face each other across a tiny line—just feet apart, yet worlds away.”"
    },
    {
      id: "kw29",
      ref: "STORY 29 · KOREA TODAY",
      title: "Life in North Korea Today",
      shortTitle: "Life in North Korea",
      dateLabel: "Today",
      startDate: "1948", endDate: "TODAY",
      phases: ["today"], side: "comm", major: false, layout: "parchment-left",
      lon: 125.762, lat: 39.039, cardPos: [386, 174],
      gallery: ["kw28_pyongyang", "kw28_street", "kw29_g2"],
      galleryCaptions: ["Tall apartment towers line the calm Taedong River in Pyongyang, with the giant pyramid-shaped Ryugyong Hotel rising on the skyline.", "Colorful modern apartment towers rise over Mirae Scientists Street in Pyongyang, yet the wide six-lane road below has only a few cars.", "North Korean riders wait inside a train car as the doors prepare to close on the deep underground Pyongyang Metro."],
      video: "learnBrightNK",
      photoCaption: "Tall apartment towers line the calm Taedong River in Pyongyang, with the giant pyramid-shaped Ryugyong Hotel rising on the skyline.",
      location: "Pyongyang &amp; North Korea",
      command: "Ruled by Kim Jong-un",
      outcome: "Strict rules &amp; daily hardships",
      forcesUnLabel: "Freedoms Missing",
      forcesCommLabel: "Daily Life &amp; Hardships",
      forcesUn: "People cannot vote freely, travel abroad, watch outside TV, or browse the open internet.",
      forcesComm: "Many families face power outages, fewer foods &amp; medicines, and strict government rules.",
      loggedBy: "World Geog. Notes", approvedBy: "Classroom Archive",
      flags: ["DPRK"],
      chartStart: 56.0, chartSpan: 1.85,
      prose: [
        "About 26 million people live in North Korea. One family has ruled the country strictly since 1948—today led by Kim Jong-un. Citizens cannot vote for different leaders or freely share opinions about the government.",
        "Life can be very hard for many families, especially outside the capital city of Pyongyang. Electricity often goes out at night, healthy food and medicines can be scarce, and most people do not own a car or have open internet.",
        "Still, North Korean kids go to school, play soccer, learn music, and love their families—just like kids everywhere. Their lessons strongly teach them to admire and obey their country's leaders."
      ],
      nbFacts: [
        { k: "People", v: "About 26 million citizens" },
        { k: "Hardships", v: "Less power, food &amp; no open web" },
        { k: "Capital", v: "Pyongyang (on the Taedong River)" }
      ],
      nbQuote: "“From space at night, the shortage of electricity tells a quiet story about daily life.”"
    },
    {
      id: "kw30",
      ref: "STORY 30 · KOREA TODAY",
      title: "Life in South Korea Today",
      shortTitle: "Life in South Korea",
      dateLabel: "Today",
      startDate: "1948", endDate: "TODAY",
      phases: ["today"], side: "un", major: false, layout: "photo-left",
      lon: 126.978, lat: 37.566, cardPos: [912, 428],
      gallery: ["kw28_seoul", "kw30_g2", "kw30_g3"],
      galleryCaptions: ["Seoul glows brilliantly at dusk, with illuminated skyscrapers, busy neighborhoods, and lit bridges stretching across the wide Han River.", "A traditional wooden royal hall with curved dark-tile roofs stands peacefully inside the palace grounds right in the middle of Seoul.", "Brightly painted red and green beams decorate Gyeongbokgung Palace, honoring centuries of Korean history beside the modern capital."],
      video: "southKoreaKids",
      photoCaption: "Seoul glows brilliantly at dusk, with illuminated skyscrapers, busy neighborhoods, and lit bridges stretching across the wide Han River.",
      location: "Seoul &amp; South Korea",
      command: "Elected President &amp; Democracy",
      outcome: "Strong economy &amp; everyday freedoms",
      forcesUnLabel: "Freedoms People Enjoy",
      forcesCommLabel: "Comparing Both Sides",
      forcesUn: "Free elections, open internet, free speech, freedom of religion, and travel around the world.",
      forcesComm: "Same language &amp; heritage as the North—yet very different rights, jobs, and daily choices.",
      loggedBy: "World Geog. Notes", approvedBy: "Classroom Archive",
      flags: ["ROK", "USA"],
      chartStart: 56.0, chartSpan: 1.85,
      prose: [
        "After the war ended in 1953, South Korea had to rebuild almost everything from scratch. Today, over 51 million people live in one of the most modern, prosperous democracies on Earth.",
        "South Koreans enjoy important freedoms: they vote for their leaders, share ideas openly, choose their religion, use high-speed internet, and travel freely to other countries.",
        "Kids in South Korea love sports, video games, comic books, and K-pop music, and they work hard in school. The country is also famous for building smartphones, cars, ships, and fast bullet trains."
      ],
      nbFacts: [
        { k: "People", v: "Over 51 million citizens" },
        { k: "Freedoms", v: "Vote, speak freely &amp; travel anywhere" },
        { k: "Known For", v: "Tech, cars, fast trains &amp; K-pop" }
      ],
      nbQuote: "“In one lifetime, South Korea rebuilt from rubble into a bright, free, global leader.”"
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
      { label: "1956–90", yearStart: null },
      { label: "2000s", yearStart: null },
      { label: "Korea Today", yearStart: "TODAY" },
      { label: "Now", yearStart: null }
    );
    return cols;
  }
};
