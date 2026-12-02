// ============================================================
//  EDIT THIS FILE to update your portfolio. No other file needed.
// ============================================================

const SITE = {
  name: "Mayank Choudhary",
  role: "Game Developer",
  tagline: "I build systems-heavy games in Unity and Unreal Engine: physics, destruction, gore and unusual input.",
  about: "I'm a game developer working in Unity and Unreal Engine. I like systems-heavy games: physics, destruction, damage simulation, and unusual ways to play such as voice and webcam input.",
  skills: ["Unreal Engine 5", "Unity 6", "C#", "C++", "Blueprints", "Gameplay programming", "Physics & destruction", "Gore & soft-body damage systems", "Enemy AI", "UI & menus", "VR"],
  github: "https://github.com/mayank2314-23432",        // e.g. "https://github.com/your-username"
  contactEmail: "mayankchoudhary026@gmail.com",    // optional, shown as a contact button if filled in

  // Studio (shown in the hero and resume section)
  studio: { name: "Ping Spike Interactive", role: "Co-founder & Systems Architect", url: "https://ping-spike-hazel.vercel.app" },

  // Downloadable resumes (PDFs in the resume/ folder)
  resumes: [
    { label: "Game Developer Resume", file: "resume/Mayank_Choudhary_Game_Developer_Resume.pdf" },
    { label: "Game Designer Resume", file: "resume/Mayank_Choudhary_Game_Designer_Resume.pdf" }
  ],

  // TeatherLab Discord
  discordInvite: "https://discord.gg/dgrTyX7hv",  // e.g. "https://discord.gg/abc123"
  discordServerId: ""  // optional: shows live "members online" (enable Server Settings > Widget in Discord)
};

// status: "In development" | "Prototype" | "Demo available" | "Released"
// features: short bullet list shown on the card
// video:  optional looping preview clip (mp4, no audio) played on the card; image is used as its poster
// image:  path to a screenshot, e.g. "images/teatherlab.jpg" (leave "" for the generated cover)
// links:  any of { play, trailer, steam, itch, github }
const GAMES = [
  {
    title: "TeatherLab",
    engine: "Unreal Engine 5",
    genre: "Physics sandbox",
    status: "In development",
    blurb: "A first-person physics lab built around a custom soft-body damage system. Targets are built from layered tissue that deforms, tears and breaks apart realistically, and every weapon leaves its own kind of damage. Join the Discord to follow progress and give feedback.",
    features: ["Custom soft-body damage plugin with layered tissue", "Weapon-specific damage: cuts, impacts and tears", "Persistent fragments, gore and fluid effects"],
    accent: "#7c5cff",
    image: "images/teatherlab.jpg",
    links: { github: "https://github.com/mayank2314-23432/global-user.mayank/tree/main/games/TeatherLab" },
    hasDiscord: true,
    featured: true
  },
  {
    title: "Borrowed",
    engine: "Unity 6",
    genre: "Puzzle adventure",
    status: "Demo available",
    blurb: "You are a fragile spirit orb that survives by possessing hosts. Every host guards its own puzzle, and you solve them with your voice, microphone and webcam, or with keyboard and mouse, all while a predator hunts the orb between bodies. Windows build available.",
    features: ["Possession mechanic with a unique puzzle per host", "Voice, microphone and webcam input with keyboard and mouse fallback", "Predator AI that hunts the orb"],
    accent: "#ff8a3c",
    image: "images/borrowed.jpg",
    links: { play: "https://github.com/mayank2314-23432/global-user.mayank/releases/tag/borrowed-v1.0", github: "https://github.com/mayank2314-23432/global-user.mayank/tree/main/games/Borrowed" }
  },
  {
    title: "Havoworld",
    engine: "Unity",
    genre: "Destruction sandbox",
    status: "Demo available",
    blurb: "A physics destruction sandbox. Structures fracture into chunks and debris based on where and how hard they are hit, so every collapse plays out differently. Built to stay smooth even when whole buildings come down. Windows build available.",
    features: ["Impact-based fracture driven by hit point and force", "Chunk and debris physics with object pooling", "Camera shake and impact effects"],
    accent: "#2fd6a3",
    image: "images/havoworld.jpg",
    links: { play: "https://github.com/mayank2314-23432/global-user.mayank/releases/tag/havoworld-v1.0", github: "https://github.com/mayank2314-23432/global-user.mayank/tree/main/games/Havoworld" }
  },
  {
    title: "TeatherLab 2D",
    engine: "Unity",
    genre: "2D gore sandbox",
    status: "In development",
    blurb: "A 2D spin-off of TeatherLab: a physics-driven gore sandbox where targets take layered damage. Every hit strips away another layer, breaking the target apart piece by piece and throwing off blood and fragments.",
    features: ["Layered 2D damage that breaks targets apart piece by piece", "Physics-driven blood particles and flying fragments", "Fast, mouse-driven interaction for instant feedback"],
    accent: "#f43f5e",
    image: "images/teatherlab-2d.jpg",
    video: "images/teatherlab-2d.mp4",
    links: { github: "https://github.com/mayank2314-23432/global-user.mayank/tree/main/games/TeatherLab2D" }
  },
  {
    title: "Burned Lines",
    engine: "Unreal Engine 5",
    genre: "Survival FPS",
    status: "In development",
    blurb: "A dark, gritty first-person survival shooter. Fight through a collapsing facility with limited stamina and a flashlight, where fire, falling ceilings and sparking wires are as dangerous as the enemies, and every shot lands on a detailed damage system.",
    features: ["Sprint and stamina, flashlight, lean and cover", "Environmental hazards: fire, collapsing floors, falling ceilings", "Detailed location-based damage on enemies"],
    accent: "#ff4d5e",
    image: "images/burned-lines.jpg",
    links: { github: "https://github.com/mayank2314-23432/global-user.mayank/tree/main/games/BurnedLines" }
  }
  // Add more games by copying a block above.
];
