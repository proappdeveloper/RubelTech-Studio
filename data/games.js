/**
 * RubelTech Studio — Mobile Games Data
 * ---------------------------------------------------------------------------
 * Each game supports `description` (short) and `longDescription` (full).
 * Leave `playStoreUrl: ""` while in development; add a valid Google Play URL
 * when published.
 * ---------------------------------------------------------------------------
 */

window.RUBELTECH_GAME_CATEGORIES = [
  "Puzzle",
  "Arcade",
  "Strategy",
  "Casual"
];

window.RUBELTECH_GAMES = [
  {
    id: "hex-logic-placeholder",
    name: "Hexa Pulse Logic",
    packageName: "com.rubeltech.hexapulse",
    icon: "assets/icons/game-placeholder-1.svg",
    coverImage: "assets/images/game-cover-1.svg",
    description: "A minimalist spatial puzzle game where players connect glowing nodes and solve progressively deeper logic boards.",
    longDescription: [
      "Hexa Pulse Logic challenges your spatial reasoning with clean, distraction-free hexagonal puzzle boards.",
      "Planned Highlights:\n• Handcrafted logic levels ranging from relaxing warmups to brain-teasing challenges.\n• Smooth touch interactions with crisp visual and audio feedback.\n• Offline playability designed for quick sessions anywhere."
    ],
    category: "Puzzle",
    playStoreUrl: "",
    status: "In Development",
    screenshots: [
      "assets/screenshots/game-screen-1.svg",
      "assets/screenshots/game-screen-2.svg"
    ]
  },
  {
    id: "orbit-dash-placeholder",
    name: "Neon Orbit Runner",
    packageName: "com.rubeltech.neonorbit",
    icon: "assets/icons/game-placeholder-2.svg",
    coverImage: "assets/images/game-cover-2.svg",
    description: "Fast-paced arcade reflex challenges with smooth touch controls, crisp visuals, and quick play sessions.",
    longDescription: [
      "Neon Orbit Runner is an upcoming arcade reflex game built around timing, momentum, and vibrant neon-purple aesthetics.",
      "Planned Highlights:\n• One-tap responsive arcade controls tuned for 60fps mobile gameplay.\n• Dynamic obstacle patterns and progressive speed challenges.\n• Lightweight footprint optimized for a wide range of Android devices."
    ],
    category: "Arcade",
    playStoreUrl: "",
    status: "Coming Soon",
    screenshots: [
      "assets/screenshots/game-screen-2.svg",
      "assets/screenshots/game-screen-1.svg"
    ]
  }
];
