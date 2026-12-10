import { DevelopmentProject } from "../interfaces/development-project";

export const DEVELOPMENT_PROJECTS: DevelopmentProject[] = [
  {
    id: "logik",
    slug: "logik-marketing",
    title: "Logik Marketing Website",
    type: "Client Website · In Production",
    shortDescription:
      "Live website of a digital marketing agency in Aguascalientes: campaign results as charts, 90 real client posts browsed like Instagram, brand manuals, packages, videos and meetings booked on WhatsApp.",
    problem:
      "Logik Marketing runs social media and ads for more than 70 brands, but its Wix site used a different style in every section, hid prices inside images and had no way to show the agency's own work or results.",
    solution:
      "Pitched the redesign with a working prototype and closed the contract. The agency reviewed every round on a live preview with an admin panel (Express API and PostgreSQL) while we loaded their real material: client campaign results drawn as charts in code, 90 Instagram and Facebook posts grouped by industry, a page-by-page viewer for the brand manuals they designed, services with their Meta certification, packages, 20 client brands, vertical client videos and the team. The logo builds itself on load and every contact button opens WhatsApp to book a meeting. The final content was baked into a pre-rendered static build that the agency's IT uploaded to logikmkt.com, where it replaced the Wix site.",
    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SSG",
      "SEO"
    ],
    cover: "assets/projects/logik/cover.webp",
    logo: "/projects/cards/logik.webp",
    preview: "/projects/previews/logik.webp",
    gallery: [
      "projects/mockups/logik/ss1.webp",
      "projects/mockups/logik/ss2.webp",
      "projects/mockups/logik/ss3.webp",
      "projects/mockups/logik/ss4.webp",
      "projects/mockups/logik/ss5.webp",
      "projects/mockups/logik/ss6.webp",
      "projects/mockups/logik/ss7.webp",
      "projects/mockups/logik/ss8.webp",
      "projects/mockups/logik/ss9.webp",
      "projects/mockups/logik/ss10.webp"
    ],
    card: {
      background: "#ffffff",
      image: "/projects/cards/logik.webp",
      tint: "#fe5f92"
    },
    brand: {
      primary: "#fe5f92",
      secondary: "#f9b5cf",
      light: "#f8f4f3",
      accent: "#4a4a4a",
      dark: "#141012"
    },
    website: "https://www.logikmkt.com/",
    github: "https://github.com/BrunoDunay/Logik"
  },
  {
    id: "uia",
    slug: "universidad-internacional",
    title: "Universidad Internacional Website",
    type: "Production Website",
    shortDescription:
      "Institutional website with a modern and responsive user experience.",
    problem:
      "The university needed a modern website with better navigation and information access.",
    solution:
      "Built an Angular application connected to a Node.js backend and PostgreSQL database.",
    technologies: [
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL"
    ],
    cover: "assets/projects/uia/cover.webp",
    logo: "/projects/logos/Logo UI.jpg",
    preview: "/projects/previews/uia.webp",
    gallery: [
      "projects/mockups/uinternacional/ss1.png",
      "projects/mockups/uinternacional/ss2.png",
      "projects/mockups/uinternacional/ss3.png",
      "projects/mockups/uinternacional/ss4.png",
      "projects/mockups/uinternacional/ss5.png",
      "projects/mockups/uinternacional/ss6.png",
      "projects/mockups/uinternacional/ss7.png",
      "projects/mockups/uinternacional/ss8.png",
    ],
    card: {
      background: "radial-gradient(110% 100% at 92% 0%, #f7eccb 0%, transparent 58%), linear-gradient(135deg, #ffffff, #f2f1f8)",
      image: "/projects/cards/uia.webp",
      tint: "#c9a84a"
    },
    brand: {
      primary: "#aa882c",
      secondary: "#b1902f",
      light: "#fbfbfb",
      accent: "#2f2c58",
      dark: "#17142c"
    },
    website: "https://www.iinternacional.edu.mx/",
    github: ""
  },
  {
    id: "fitness-platform",
    slug: "fitness-by-evidence-platform",
    title: "Fitness by Evidence Coaching Platform",
    type: "Full Stack Application",
    shortDescription:
      "Coaching platform with a public site, a coach panel for training plans, nutrition plans and session scheduling, and a private portal for each client.",
    problem:
      "An online fitness coach built every client's training and nutrition plan by hand in spreadsheets, with no single place for clients to see their plan or report progress.",
    solution:
      "Built a server-rendered Angular site, coach panel and client portal on an Express REST API and PostgreSQL. It calculates calories, macros and training volume, schedules video-call sessions that clients join from their portal, and explains each exercise with a figure animated in code. The brand mark is drawn in SVG and assembles itself on load.",
    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JWT"
    ],
    cover: "assets/projects/fitness-platform/cover.webp",
    logo: "/projects/logos/Fitness.png",
    preview: "/projects/previews/fitness-platform.webp",
    gallery: [
      "projects/mockups/fbe-platform/ss1.png",
      "projects/mockups/fbe-platform/ss2.png",
      "projects/mockups/fbe-platform/ss3.png",
      "projects/mockups/fbe-platform/ss4.png",
      "projects/mockups/fbe-platform/ss5.png",
      "projects/mockups/fbe-platform/ss6.png",
      "projects/mockups/fbe-platform/ss7.png",
      "projects/mockups/fbe-platform/ss8.png",
      "projects/mockups/fbe-platform/ss9.png"
    ],
    card: {
      background: "radial-gradient(110% 100% at 88% 0%, #d9f3e8 0%, transparent 58%), linear-gradient(135deg, #ffffff, #eef5f1)",
      image: "/projects/cards/fitness.webp",
      tint: "#4fd6a4"
    },
    brand: {
      primary: "#0b6e4f",
      secondary: "#0a1f1c",
      light: "#f0f3f1",
      accent: "#4fd6a4",
      dark: "#1f6f94"
    },
    website: "https://fitnessbyevidence.netlify.app/",
    github: "https://github.com/BrunoDunay/Panel-administrativo-web-Fitness.git",
    quality: [
      "Security review based on OWASP: access control on every route, bcrypt with login rate limiting, input validation with zod, helmet headers and CORS limited to its own domains.",
      "54 automated tests (Vitest + Supertest), including the calculation engine checked against the coach's original spreadsheets.",
      "Every push runs the tests and a dependency audit in GitHub Actions; known vulnerable dependencies were patched (0 left)."
    ]
  },
  {
    id: "armando-ovalle",
    slug: "armando-ovalle-wedding-studio",
    title: "Armando Ovalle Wedding Studio",
    type: "Full Stack Website",
    shortDescription:
      "Wedding and event photographer's website, live with his real work: nine service pages with galleries and packages, an availability calendar and an admin panel he runs himself.",
    problem:
      "Jorge Armando Ovalle covers weddings, XV años, proposals and studio sessions in Aguascalientes and across Mexico. He needed a site that sells with his photography, answers the usual questions and shows which dates are free, with content he can change without a developer.",
    solution:
      "A server-rendered Angular site and admin panel on an Express REST API and PostgreSQL. From the panel he edits services, galleries, packages, FAQ, legal pages and the calendar, uploads photos and service videos straight to Cloudinary, and manages bookings with contracts and confirmation emails. Seasonal themes (Día de Muertos, Christmas, Independence Day and more) restyle the site on their own by date.",
    technologies: [
      "Angular",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Cloudinary",
      "JWT",
      "SEO"
    ],
    cover: "assets/projects/armando-ovalle/cover.webp",
    logo: "/projects/cards/armando-ovalle.webp",
    preview: "/projects/previews/armando-ovalle.webp",
    gallery: [
      "projects/mockups/armando-ovalle/ss1.webp",
      "projects/mockups/armando-ovalle/ss2.webp",
      "projects/mockups/armando-ovalle/ss3.webp",
      "projects/mockups/armando-ovalle/ss4.webp",
      "projects/mockups/armando-ovalle/ss5.webp",
      "projects/mockups/armando-ovalle/ss6.webp",
      "projects/mockups/armando-ovalle/ss7.webp",
      "projects/mockups/armando-ovalle/ss8.webp"
    ],
    card: {
      background: "#2a2421",
      photo: "/projects/cards/armando-ovalle-photo.webp",
      image: "/projects/cards/armando-ovalle.webp",
      tint: "#d9b994"
    },
    brand: {
      primary: "#7d5f4b",
      secondary: "#d9b994",
      light: "#faf7f3",
      accent: "#f1ebe4",
      dark: "#2a2421"
    },
    website: "https://armandoovalle.netlify.app/",
    github: "https://github.com/BrunoDunay/Fotografia-pagina-web.git",
    quality: [
      "Security review based on OWASP: JWT on every admin route, rate-limited login, zod validation and helmet headers.",
      "Photo uploads are checked by type, size and the file's real binary signature, not just its extension.",
      "76 automated tests (Vitest + Supertest), including an API security suite; every push runs them with a dependency audit in GitHub Actions."
    ]
  },
  {
    id: "pokedex",
    slug: "pokedex",
    title: "Pokédex Explorer",
    type: "Frontend Application",
    shortDescription:
      "Pokédex with type filters, pagination and detailed stats for every Pokémon.",
    problem:
      "Browsing more than 1,300 Pokémon from a public API needs fast navigation and a clear way to read each one's data.",
    solution:
      "Built an Angular single-page app on top of PokéAPI with URL-driven filters and pagination, response caching, light and dark themes and animated transitions between list and detail.",
    technologies: [
      "Angular",
      "TypeScript",
      "RxJS",
      "CSS",
      "PokéAPI"
    ],
    cover: "assets/projects/pokedex/cover.webp",
    logo: "/projects/logos/Pokedex.png",
    preview: "/projects/previews/pokedex.webp",
    gallery: [
      "projects/mockups/pokedex/ss1.png",
      "projects/mockups/pokedex/ss2.png",
      "projects/mockups/pokedex/ss3.png",
      "projects/mockups/pokedex/ss4.png",
      "projects/mockups/pokedex/ss5.png"
    ],
    card: {
      background: "radial-gradient(70% 120% at 18% 50%, rgba(238,21,21,.55), transparent 62%), linear-gradient(135deg, #1d1d1f, #2b1215)",
      image: "/projects/cards/pokedex.webp",
      tint: "#ff4d4d"
    },
    brand: {
      primary: "#ee1515",
      secondary: "#f7d02c",
      light: "#f5f5f7",
      accent: "#6390f0",
      dark: "#1d1d1f"
    },
    website: "https://neurobit-pokedex.vercel.app/",
    github: "https://github.com/BrunoDunay/neurobit-pokedex.git"
  },
  {
    id: "cafecito",
    slug: "cafecito-feliz",
    title: "Cafecito Feliz POS System",
    type: "Full Stack Application",
    shortDescription:
      "POS system for managing products, customers and daily sales.",
    problem:
      "Small businesses need a simple way to manage inventory and sales.",
    solution:
      "Developed a POS application with authentication, inventory and sales management.",
    technologies: [
      "Angular",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT"
    ],
    cover: "assets/projects/cafecito/cover.webp",
    logo: "/projects/logos/cafeteriaPOS.png",
    preview: "/projects/previews/cafecito.webp",
    gallery: [
      "projects/mockups/cafecito/ss1.png",
      "projects/mockups/cafecito/ss2.png",
      "projects/mockups/cafecito/ss3.png",
      "projects/mockups/cafecito/ss4.png",
      "projects/mockups/cafecito/ss5.png",
      "projects/mockups/cafecito/ss6.png"
    ],
    card: {
      background: "radial-gradient(100% 100% at 85% 0%, #86a88a 0%, transparent 60%), linear-gradient(135deg, #5f7f63, #3f5a45)",
      image: "/projects/cards/cafecito.webp",
      tint: "#e0a35c"
    },
    brand: {
      primary: "#5f7f63",
      secondary: "#c7853a",
      light: "#f5f5f5",
      accent: "#5e7c8a",
      dark: "#354044"
    },
    website: "https://cafecito-pos-ecru.vercel.app/",
    github: "https://github.com/BrunoDunay/cafecito-pos.git",
    quality: [
      "Security audit with a failing test written first for each issue: passwords were being written to the error log, the login accepted NoSQL operators, and two simultaneous sales could sell the last item twice.",
      "Stock now drops atomically and rolls back if any product runs out, so a failed sale never leaves inventory half-discounted.",
      "31 automated tests (Jest + Supertest on an in-memory MongoDB) and a dependency audit on every push; 0 known vulnerabilities in production dependencies."
    ]
  },
  {
    id: "funko",
    slug: "funko-ecommerce",
    title: "Funko Ecommerce",
    type: "E-commerce Platform",
    shortDescription:
      "E-commerce system with authentication and product management.",
    problem:
      "Build a complete e-commerce platform with real business workflows.",
    solution:
      "Created a full stack application with authentication, product management and shopping cart.",
    technologies: [
      "Angular",
      "Node.js",
      "MongoDB",
      "Bootstrap",
      "JWT"
    ],
    cover: "assets/projects/funko/cover.webp",
    logo: "/projects/logos/FUNKOTEKA.png",
    preview: "/projects/previews/funko.webp",
    gallery: [
      "projects/mockups/ecomerce/ss1.png",
      "projects/mockups/ecomerce/ss2.png",
      "projects/mockups/ecomerce/ss3.png",
      "projects/mockups/ecomerce/ss4.png",
      "projects/mockups/ecomerce/ss5.png",
      "projects/mockups/ecomerce/ss6.png",
      "projects/mockups/ecomerce/ss7.png",
      "projects/mockups/ecomerce/ss8.png",
      "projects/mockups/ecomerce/ss9.png",
      "projects/mockups/ecomerce/ss10.png",
      "projects/mockups/ecomerce/ss11.png",
      "projects/mockups/ecomerce/ss12.png",
      "projects/mockups/ecomerce/ss13.png",
      "projects/mockups/ecomerce/ss14.png",
      "projects/mockups/ecomerce/ss15.png",
      "projects/mockups/ecomerce/ss16.png"
    ],
    card: {
      background: "radial-gradient(90% 120% at 100% 100%, #ff5ca8 0%, transparent 60%), linear-gradient(135deg, #4b0a80, #8a1fb8)",
      image: "/projects/cards/funko.webp",
      tint: "#ff5ca8"
    },
    brand: {
      primary: "#6A0DAD",
      secondary: "#FF5CA8",
      light: "#ffffff",
      accent: "#111111",
      dark: "#2b2b2b"
    },
    website: "https://funko-ecommerce-sable.vercel.app/",
    github: "https://github.com/BrunoDunay/Ecommerce-Proyecto-Final.git",
    quality: [
      "Security audit with a failing test written first for each issue: prices came from the browser, a public user search exposed password hashes, and orders, carts and payment methods could be read by other customers (IDOR).",
      "Prices and offers are now taken from the database, every resource checks its owner, and card numbers are stored masked (last 4 digits only).",
      "20 automated tests (Jest + Supertest on an in-memory MongoDB) and a dependency audit on every push; 0 known vulnerabilities in the API."
    ]
  }
];