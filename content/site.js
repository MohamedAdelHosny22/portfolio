/* ═══════════════════════════════════════════════════════════════════════
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   Everything the site says lives here: your details, the three numbers,
   and the project list. The design reads this file and draws itself.

   HOW TO ADD A PROJECT
   1. Copy one block from `projects` below, paste it above the last one.
   2. Change the fields. Put the phone screenshot in assets/screens/ and
      write its filename in `screen`.
   3. Save the file (Commit changes on github.com). The site rebuilds.

   HOW TO REMOVE A PROJECT
   Delete its block. The list re-flows on its own. Nothing else to change.

   FIELDS
   id          short unique word, no spaces
   name        what the card shows
   tagline     one short line under the name
   description two sentences at most
   stack       words shown as tags
   links       repo / demo / store, leave "" to hide that link
   screen      not read yet: the Work tiles are drawn, so no screenshot is shown
   screenZoom  optional: crop in on the screenshot (1.5 = show the top 2/3)
   media       "cleared"  = you may show it publicly
               "review"   = you sent it, not yet confirmed public (shows a placeholder)
               "mock"     = invented screen, safe to publish
   kind        "repo" for a public repository, "case-study" for client work
   namePublic  false hides the real name and shows `alias` instead, for work
               you are not yet cleared to name in public
   ═══════════════════════════════════════════════════════════════════════ */

const site = {
  profile: {
    name: "Mohamed Adel",
    role: "Flutter developer",
    location: "Cairo, Egypt",
    email: "mohamedadelhosny220@gmail.com",
    phone: "+20 120 468 4880",
    github: "https://github.com/MohamedAdelHosny22",
    cv: "assets/cv/Mohamed-Adel-CV.pdf",

    // Palette. "paper" is the current one: bone paper, ink, oxblood.
    // The hex values themselves are in the PALETTES map in index.html.
    theme: "paper",

    // The project shown in the big phone at the top of the page.
    heroProject: "skycast",

    kicker: "Independent · Flutter, end to end",
    headline: ["The app", "and the ", "system"],
    intro:
      "Two years of production apps, built end to end by one developer: the interface, the state, the Firebase side.",
    about:
      "I build Flutter apps that ship. Two years in production, mostly on my own: screens, state management, API layers and the backend glue that holds them together. I care about the unglamorous part, the loading states and the empty states and what happens when the network drops."
  },

  // The three numbers. Change them here once and every place updates.
  stats: [
    { value: "2", label: "years production" },
    { value: "20", label: "public repos" },
    { value: "40%", label: "fewer requests" }
  ],

  projects: [
    {
      id: "news-hub",
      statusTone: "dark",
      name: "NewsCloud",
      tagline: "Headlines in six categories, built on a feature-first structure.",
      description:
        "A Flutter news app on the NewsAPI feed. Six categories, a shared article model, and loading states that hold instead of flashing.",
      stack: ["Flutter", "Dio", "REST"],
      links: { repo: "https://github.com/MohamedAdelHosny22/Flutter-News-Hub" },
      screen: "assets/screens/news.png",
      screens: ["assets/work/repo-news.jpg"],
      screenZoom: 1.5,
      screenAlign: "top",
      media: "cleared",
      kind: "repo"
    },
    {
      id: "notes",
      statusTone: "light",
      name: "Notes",
      tagline: "List, search and edit, with state handled properly.",
      description:
        "A notes app with a clean list and detail flow, local persistence and a BLoC layer so the UI stays honest about what is saved.",
      stack: ["Flutter", "BLoC", "Local storage"],
      links: { repo: "https://github.com/MohamedAdelHosny22/Notes-App-Flutter" },
      screen: "assets/screens/notes.png",
      screens: ["assets/work/repo-notes1.jpg", "assets/work/repo-notes2.jpg", "assets/work/repo-notes3.jpg"],
      media: "cleared",
      kind: "repo"
    },
    {
      id: "skycast",
      statusTone: "light",
      name: "SkyCast",
      tagline: "Current conditions and a short forecast for one city.",
      description:
        "A weather app on a live REST feed, with BLoC state and a screen that stays readable when the request fails.",
      stack: ["Flutter", "BLoC", "REST"],
      links: { repo: "https://github.com/MohamedAdelHosny22/skycast-weather-app" },
      screen: "assets/screens/skycast.png",
      screens: ["assets/work/repo-skycast.jpg"],
      media: "cleared",
      kind: "repo"
    },
    {
      id: "scholar-chat",
      statusTone: "dark",
      name: "Scholar Chat",
      tagline: "Real-time messaging on Firebase.",
      description:
        "A chat app with Firebase auth and a realtime message stream, built around a message model that survives a dropped connection.",
      stack: ["Flutter", "Firebase", "Realtime"],
      links: { repo: "https://github.com/MohamedAdelHosny22/Scholar-Chat-Flutter" },
      screen: "assets/screens/chat.png",
      screens: ["assets/work/repo-scholar1.jpg", "assets/work/repo-scholar2.jpg"],
      media: "cleared",
      kind: "repo"
    },
    {
      id: "store",
      statusTone: "dark",
      name: "TrendStore",
      tagline: "Product feed, detail and update flows.",
      description:
        "An e-commerce client on a live product API: catalogue, product detail and an update form, all driven by one product model.",
      stack: ["Flutter", "Dio", "REST"],
      links: { repo: "https://github.com/MohamedAdelHosny22/flutter-store-app" },
      screen: "assets/screens/store.png",
      screens: ["assets/work/repo-store2.jpg", "assets/work/repo-store1.jpg"],
      media: "cleared",
      kind: "repo"
    },
    {
      id: "smart-safety",
      statusTone: "dark",
      name: "Smart Safety",
      tagline: "Gas detection for field teams: live readings, device pairing, alerts and history.",
      description:
        "A field tool for gas detectors: pair a device, watch readings live, get pushed when a threshold is crossed, and read the history afterwards. Solo build, Firebase backend and push.",
      stack: ["Flutter", "Firebase", "Push"],
      links: {},
      screens: ["assets/work/smart-safety-1.jpg", "assets/work/smart-safety-2.jpg", "assets/work/smart-safety-3.jpg"],
      badge: "FIGMA MOCKUP",
      media: "mock",
      kind: "case-study"
    },
    {
      id: "carvooo",
      statusTone: "light",
      name: "CarVooo",
      tagline: "Image caching cut network requests by 40% on a client automotive app.",
      description:
        "Client work on a Flutter automotive app: image caching and a reworked data layer cut network requests by 40%, with no change to what the user sees.",
      stack: ["Flutter", "REST"],
      links: {},
      screens: ["assets/work/carvooo-1.jpg", "assets/work/carvooo-2.jpg", "assets/work/carvooo-3.jpg"],
      badge: "FIGMA MOCKUP",
      media: "mock",
      kind: "case-study"
    },
    {
      id: "trusted",
      statusTone: "dark",
      name: "Trusted",
      tagline: "A marketplace for game accounts, traded through verified mediators.",
      description:
        "Browse listings, open an account in detail, and complete the trade through a verified mediator. Company work, designed in Figma.",
      stack: ["Figma"],
      links: {},
      screens: ["assets/work/trusted-1.jpg", "assets/work/trusted-2.jpg", "assets/work/trusted-3.jpg"],
      badge: "FIGMA MOCKUP",
      media: "mock",
      kind: "case-study"
    },
    {
      id: "quran",
      statusTone: "light",
      name: "Quran App",
      tagline: "Onboarding, a surah list and a reader with per-ayah playback.",
      description:
        "A Quran reading app: sign-in, surah list with Meccan and Medinan notes, and a reader with translation and recitation controls. Designed in Figma, implemented in Flutter.",
      stack: ["Figma", "Flutter"],
      links: {},
      screens: ["assets/work/quran-1.jpg", "assets/work/quran-2.jpg", "assets/work/quran-3.jpg"],
      badge: "FIGMA MOCKUP \u00b7 DESIGN BY TANVIR AHASSAN",
      credit: "Designed by Tanvir Ahassan in Figma Community \u00b7 Flutter implementation by Mohamed Adel",
      media: "mock",
      kind: "case-study"
    }
  ]
};

export default site;
