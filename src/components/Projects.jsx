import { BookOpen, Building2, Database, Feather, HeartPulse, Navigation, Plane, Rocket, Smartphone } from 'lucide-react'
import FeaturedProjectCard from './FeaturedProjectCard'

const apkProjects = [
  {
    id: 'anapharm',
    kicker: '01 / ANDROID APK & 3D HEALTHCARE',
    title: 'AnaPharm',
    tagline: '3D Human Anatomy & Bangladesh Medicine Database.',
    description:
      'Bilingual (Bangla/English) 3D anatomy viewer and pharmaceutical directory combining WebGL dissection and physiological simulations with 33,200+ Bangladesh medicine brands.',
    statusLabel: 'Web & APK',
    tags: ['Three.js', 'React Native', 'Expo'],
    icon: HeartPulse,
    images: [
      { src: '/projects/anapharm-medicines.jpg', alt: 'AnaPharm medicines and commercial brands directory with Bangla search' },
      { src: '/projects/anapharm-anatomy.jpg', alt: 'AnaPharm 3D human anatomy viewer with layered dissection and X-ray mode' },
      { src: '/projects/anapharm-settings.jpg', alt: 'AnaPharm app data statistics, theme options, and typography settings' },
    ],
    highlights: [
      '360° 3D human anatomy with layered dissection, exploded view, and X-ray mode',
      'Real-time cardiac BPM, lung respiration, and blood circulation simulations',
      '33,200+ commercial brands and 2,594 generic medicines with Bangla indications',
    ],
    stats: [
      { value: '33,200+', label: 'Medicine Brands' },
      { value: '2,594', label: 'Generic Drugs' },
      { value: '3D WebGL', label: 'Anatomy Layers' },
      { value: 'v3.5', label: 'Web & Android APK' },
    ],
    liveUrl: 'https://anapharm.vercel.app/',
    liveLabel: 'Launch App',
    githubUrl: 'https://github.com/salman-anik/AnaPharm',
    extraAction: {
      label: 'APK',
      url: 'https://github.com/salman-anik/AnaPharm/releases',
    },
  },
  {
    id: 'anabook',
    kicker: '02 / ANDROID APK & DIGITAL READER',
    title: 'AnaBook',
    tagline: 'Offline-first Android eBook reader for 29,178+ Bangla, English & NCTB books.',
    description:
      'Standalone React Native & Expo mobile reader with 5 tactile reading themes, batch offline folder downloads, full Series & Collections shortcut browsing, and built-in in-app APK updates.',
    statusLabel: 'Web & APK',
    tags: ['React Native', 'Expo', 'TypeScript'],
    icon: Smartphone,
    images: [
      { src: '/projects/anabook-home.jpg', alt: 'AnaBook mobile home screen with Suggested For You and Popular Authors' },
      { src: '/projects/anabook-categories.jpg', alt: 'AnaBook Categories screen showing 29,178 books across genres' },
      { src: '/projects/anabook-search.jpg', alt: 'AnaBook Search screen with featured authors and category filters' },
    ],
    highlights: [
      'Instant search & browsing across 29,178+ verified books and 19,254+ Series & Collections links',
      '5 reading themes (Espresso, Matcha, Midnight, Sepia, Rosewood), offline shelf & batch folder downloads',
      'Built-in in-app APK updater with live progress tracking and automated GitHub Actions release builds',
    ],
    stats: [
      { value: '29,178+', label: 'eBooks Indexed' },
      { value: '5 Themes', label: 'Reader Modes' },
      { value: 'Offline', label: 'Batch Downloads' },
      { value: 'v1.1.4', label: 'Android APK' },
    ],
    liveUrl: 'https://anabook-bd.vercel.app/',
    liveLabel: 'Launch Web',
    githubUrl: 'https://github.com/salman-anik/AnaBook',
    extraAction: {
      label: 'APK',
      url: 'https://github.com/salman-anik/AnaBook/releases/latest/download/AnaBook.apk',
    },
  },
  {
    id: 'ewuee',
    kicker: '03 / ANDROID APK & 3D INDOOR NAV',
    title: 'Ewuee',
    tagline: '3D campus explorer & Wi-Fi fingerprint indoor navigation for East West University.',
    description:
      'A Capacitor Android app and Three.js 3D indoor navigator for East West University featuring multi-floor room search, From–To turn-by-turn routing, Wi-Fi fingerprint indoor localization, and Day/Sunset/Night campus views.',
    statusLabel: 'Web & APK',
    tags: ['Three.js', 'Capacitor', 'Firebase'],
    icon: Navigation,
    images: [
      { src: '/projects/ewuee-day.jpg', alt: 'Ewuee 3D East West University campus exterior at sunset with room search and navigation' },
      { src: '/projects/ewuee-floor.jpg', alt: 'Ewuee 2F multi-floor cutaway view showing detailed EWU rooms and courtyard' },
      { src: '/projects/ewuee-night.jpg', alt: 'Ewuee 3D campus night mode with starry sky and lighting' },
    ],
    highlights: [
      'Interactive 3D EWU campus with multi-floor cutaway views (All / 1F–9F) and room-level search',
      'From–To indoor routing and Wi-Fi fingerprint localization backed by Firebase Firestore',
      'Dynamic Sunset & Night sky modes packaged as a native Android APK via Capacitor',
    ],
    stats: [
      { value: '3D Nav', label: 'Indoor Routing' },
      { value: 'Wi-Fi', label: 'Localization' },
      { value: 'Multi-Floor', label: 'Room Cutaways' },
      { value: 'Android', label: 'Capacitor APK' },
    ],
    liveUrl: 'https://ewuee.vercel.app/',
    liveLabel: 'Launch Web',
    githubUrl: 'https://github.com/salman-anik/ewuee',
    extraAction: {
      label: 'APK',
      url: 'https://github.com/salman-anik/ewuee/releases/latest/download/ewuee.apk',
    },
  },
]

const threeDProjects = [
  {
    id: 'frustration',
    kicker: '01 / 3D AERIAL STRIKE & CAMPUS SIM',
    title: 'Frustration',
    tagline: 'Supersonic 3D fighter jet aerial strike & East West University campus simulator.',
    description:
      'A high-performance React Three Fiber and Three.js 3D simulator featuring supersonic fighter jet flight with realistic aerodynamics, combat effects, dual-ring tactical HUD, and third-person EWU campus exploration.',
    statusLabel: '3D WebGL',
    tags: ['Three.js', 'React Three Fiber', 'TypeScript'],
    icon: Plane,
    image: '/projects/frustration.jpg',
    imageAlt: 'Frustration 3D fighter jet flying over East West University campus in Aftabnagar',
    highlights: [
      'Supersonic vapor cones, shockwave burst, Mach diamonds, slipstream ribbons, and afterburner trails',
      'Dual Jet flight & 3rd-person Walk modes across EWU buildings, main gate, and Aftabnagar cityscape',
      'Dual-ring tactical combat HUD, interactive minimap radar, full Dhaka map modal, and realistic SFX audio',
    ],
    stats: [
      { value: 'Supersonic', label: 'Vapor Cones & Mach' },
      { value: 'Dual HUD', label: 'Tactical Radar & Map' },
      { value: 'Jet + Walk', label: 'Dual Sim Modes' },
      { value: '5 Tiers', label: 'Graphics Quality' },
    ],
    liveUrl: 'https://frustration-omega.vercel.app/',
    liveLabel: 'Launch Sim',
  },
  {
    id: 'albartross-sa',
    kicker: '02 / 3D PROCEDURAL WEBGL',
    title: 'Albartross SA',
    tagline: 'Procedural 3D flight over islands, misty rivers, and open sea.',
    description:
      'A Three.js and Next.js WebGL flight world where you glide as an albatross alongside a glowing pink companion bird through dynamic weather and day/night cycles.',
    statusLabel: '3D WebGL',
    tags: ['Three.js', 'Next.js', 'WebGL'],
    icon: Feather,
    image: '/projects/albartross.jpg',
    imageAlt: 'Albartross SA two birds flying together over a flower island',
    highlights: [
      'Infinite streaming islands, waterfalls, coastal foam, and stone monoliths',
      'Pink companion bird with roaming AI, Fly Together mode, and explore-together guidance',
      'Day/night sky, mist, rain, snow, sea ice floes, rotating mini-map, and mobile PWA',
    ],
    stats: [
      { value: '3D WebGL', label: 'Three.js Shaders' },
      { value: 'Companion', label: 'Partner Bird AI' },
      { value: 'Dynamic', label: 'Weather & Sky' },
      { value: 'Mobile PWA', label: 'Touch & Fullscreen' },
    ],
    liveUrl: 'https://albartross-sa.vercel.app/',
    liveLabel: 'Fly Live',
    githubUrl: 'https://github.com/salman-anik/Albartross-SA',
  },
  {
    id: 'threedewu',
    kicker: '03 / 3D ARCHITECTURAL CAMPUS MODEL',
    title: 'ThreeDewu',
    tagline: 'Interactive 3D architectural campus model of East West University (EWU).',
    description:
      'A real-time React Three Fiber and Three.js 3D campus explorer of East West University in Aftabnagar, Dhaka—featuring all campus blocks, B2–9F floor cutaways, X-Ray mode, room inspection, and GLB export.',
    statusLabel: '3D Model',
    tags: ['Three.js', 'React Three Fiber', 'TypeScript'],
    icon: Building2,
    image: '/projects/threedewu.jpg',
    imageAlt: 'ThreeDewu interactive 3D architectural model of East West University campus',
    highlights: [
      'Complete 3D campus geometry covering Block A, B, C (North/Mid/South), D, FUB, and Admin',
      '3D Exterior, Floor Cutaway (B2–9F), and X-Ray view modes with clickable building and room badges',
      'Detailed interiors including Manzur Elahi Auditorium, CSE labs, library, classrooms, and GLB export',
    ],
    stats: [
      { value: 'B2–9F', label: 'Floor Cutaways' },
      { value: '6 Blocks', label: 'Campus Buildings' },
      { value: '3 Modes', label: 'Exterior / Cut / X-Ray' },
      { value: 'GLB', label: '3D Model Export' },
    ],
    liveUrl: 'https://threedewu.vercel.app/',
    liveLabel: 'Explore 3D',
  },
  {
    id: 'finit',
    kicker: '04 / 3D PROCEDURAL SPACE EXPLORER',
    title: 'Finit',
    tagline: 'Open-world 3D space exploration game through a procedurally generated universe.',
    description:
      'An open-world Three.js and React 19 space flight game where you pilot a futuristic spacecraft across an endless procedurally generated cosmos of planets, solar systems, nebulae, and galaxies.',
    statusLabel: '3D WebGL',
    tags: ['Three.js', 'React 19', 'Gemini API'],
    icon: Rocket,
    image: '/projects/finit.png',
    imageAlt: 'Finit 3D space exploration gameplay piloting a spacecraft through planets and nebulae',
    highlights: [
      'Endless procedurally generated universe with planets, solar systems, nebulae, and galaxies',
      'Real-time 3D spacecraft flight engine built with Three.js and TypeScript',
      'Server-side Gemini API integration with Express and smooth Motion animations',
    ],
    stats: [
      { value: 'Infinite', label: 'Procedural Cosmos' },
      { value: '3D WebGL', label: 'Three.js Engine' },
      { value: 'Gemini AI', label: 'Server Integration' },
      { value: 'React 19', label: 'Modern Stack' },
    ],
    liveUrl: 'https://finit-steel.vercel.app/',
    liveLabel: 'Launch Cosmos',
  },
]

const dataCollectionProjects = [
  {
    id: 'bangladesh-public-database',
    kicker: '01 / OPEN-SOURCE DATA COLLECTION',
    title: 'Bangladesh Biggest Public Database',
    tagline: 'Structured national datasets in JSON, CSV, and GeoJSON synced with Google Drive.',
    description:
      'Centralizes fragmented civic, health, geographic, banking, educational, legal, and transport records across Bangladesh into clean, AI/ML-ready open datasets.',
    statusLabel: 'Drive Collection',
    tags: ['JSON / CSV', 'GeoJSON', 'Google Drive'],
    icon: Database,
    highlights: [
      'All 8 divisions, 64 districts, 495+ upazilas, unions, and postal codes',
      '22+ MB medicine registry, 40,000+ schools with EIIN, hospitals, and bank routing',
      'Bangladesh Constitution, Penal Code, CrPC, railway routes, and 2.33 TB Google Drive mirror',
    ],
    stats: [
      { value: '22', label: 'Dataset Domains' },
      { value: '40,000+', label: 'Schools Indexed' },
      { value: '2.33 TB', label: 'Drive Mirror' },
      { value: 'MIT', label: 'Open License' },
    ],
    githubUrl: 'https://github.com/salman-anik/Bangladesh-Biggest-Public-Database',
    extraAction: {
      label: 'Google Drive',
      url: 'https://drive.google.com/drive/folders/1ObOiGGQXl9B4bodcnDkx7g5yU_dc-Gol',
      kind: 'drive',
    },
  },
  {
    id: 'ebook-library',
    kicker: '02 / OPEN-ACCESS DIGITAL COLLECTION',
    title: 'Bangladesh Biggest eBook Library',
    tagline: '29,178+ verified Bangla, English & NCTB books synced with Google Drive.',
    description:
      'An open-access 319.4 GB Google Drive archive & GitHub catalog indexing NCTB textbooks (Class 1–12), Tafsir, Hadith, classic Bangla literature, and 19,254+ Series & Collections shortcut links.',
    statusLabel: 'Drive Collection',
    tags: ['29,178+ Books', 'PDF / EPUB', 'Google Drive'],
    icon: BookOpen,
    highlights: [
      '29,178+ verified PDF/EPUB books across Bangla, English, Islamic & Class 1–12 NCTB textbooks',
      'Automated Google Drive shortcut sync exposing 19,254+ Series & Collections links without duplication',
      'Structured JSON catalog powering offline mobile reading in AnaBook via Google Drive',
    ],
    stats: [
      { value: '29,178+', label: 'Verified Books' },
      { value: '319.4 GB', label: 'Drive Archive' },
      { value: '19,254+', label: 'Series Links' },
      { value: 'Class 1–12', label: 'NCTB Textbooks' },
    ],
    githubUrl: 'https://github.com/salman-anik/Bangladesh-Biggest-eBook-Library',
    extraAction: {
      label: 'Google Drive',
      url: 'https://drive.google.com/drive/folders/1fMsplDtUnpUhnNBJGKvYQ1sdZx0QVJWq',
      kind: 'drive',
    },
  },
]

function Projects() {
  return (
    <>
      <section className="section-shell section" id="projects">
        <div className="section-heading reveal">
          <p className="eyebrow">04 / ANDROID APPS (APK &amp; WEB)</p>
          <h2>Android Apps &amp; Portals</h2>
          <p className="section-intro">
            Offline-first React Native &amp; Expo Android applications paired with web portals and automated APK releases.
          </p>
        </div>

        <div className="projects-bento-grid">
          {apkProjects.map((project) => (
            <FeaturedProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <section className="section-shell section" id="3d-models">
        <div className="section-heading reveal">
          <p className="eyebrow">05 / 3D MODELS &amp; WEBGL</p>
          <h2>3D Models &amp; Simulators</h2>
          <p className="section-intro">
            Interactive Three.js and React Three Fiber 3D worlds, architectural campus models, and procedural simulators.
          </p>
        </div>

        <div className="projects-bento-grid">
          {threeDProjects.map((project) => (
            <FeaturedProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>

      <section className="section-shell section" id="data-collection">
        <div className="section-heading reveal">
          <p className="eyebrow">06 / DATA &amp; DRIVE COLLECTIONS</p>
          <h2>Data Collection Projects</h2>
          <p className="section-intro">
            Large-scale open datasets and curated digital archives synced with Google Drive for research and AI/ML.
          </p>
        </div>

        <div className="projects-bento-grid">
          {dataCollectionProjects.map((project) => (
            <FeaturedProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>
    </>
  )
}

export default Projects
