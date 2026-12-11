/**
 * Single source of truth for the Projects page.
 *
 * IMAGES
 * All images live in /public/images/projects. The files currently referenced are
 * clearly labelled `.svg` PLACEHOLDERS (no real screenshots exist in this repo yet).
 * To use a real screenshot: drop the file into /public/images/projects and change
 * the `src` below (e.g. "/images/projects/creatrix-pulse-dashboard.png").
 * `width`/`height` must match the real file so the aspect ratio is preserved.
 *
 * LINKS
 * `liveUrl` / `caseStudyUrl` set to null => the matching button is not rendered.
 *
 * TECH
 * Only list technologies that are confirmed. An empty array hides the tech labels.
 */

export const IMG_BASE = "/images/projects";

export const projectsMeta = {
  eyebrow: "SELECTED WORK · CREATRIX STUDIO",
  heroDescription:
    "A collection of ideas, experiments and digital products brought to life through design, engineering and creativity.",
  heroInfo: [
    { icon: "layers", label: "Selected Projects" },
    { icon: "braces", label: "Digital Experiences" },
    { icon: "calendar", label: "2025 — 2026" },
  ],
};

export const featuredProjects = [
  {
    id: "creatrix-pulse",
    number: "01",
    badge: "PROJECT 01 · FEATURED FLAGSHIP",
    category: "BUSINESS INTELLIGENCE / DATA ANALYTICS",
    name: ["CREATRIX", "PULSE"],
    tagline: "Business intelligence, simplified.",
    description:
      "Turn ordinary sales spreadsheets into meaningful business intelligence. Upload your data, explore interactive dashboards, discover hidden patterns and generate actionable reports — all from one workspace.",
    browserUrl: "creatrixpulse.vercel.app",
    images: [
      {
        label: "Dashboard",
        src: `${IMG_BASE}/creatrix-pulse-dashboard.png`,
        alt: "Creatrix Pulse dashboard overview (placeholder)",
        width: 1600,
        height: 1000,
      },
      {
        label: "Data upload",
        src: `${IMG_BASE}/creatrix-pulse-upload.png`,
        alt: "Creatrix Pulse data upload flow (placeholder)",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      {
        icon: "upload",
        title: "Smart Data Upload",
        summary: "CSV and Excel support, guided column mapping, validation, cleaning and live processing progress.",
        points: ["CSV and Excel support", "Guided column mapping", "Data validation and cleaning", "Processing progress"],
      },
      {
        icon: "chart",
        title: "Interactive Analytics",
        summary: "Revenue and sales trends, product performance, customer segmentation and financial analytics.",
        points: ["Revenue and sales trends", "Product performance", "Customer segmentation", "Financial analytics"],
      },
      {
        icon: "sparkles",
        title: "Automated Insights",
        summary: "Unusual sales patterns, revenue changes, regional comparisons and profit margin analysis.",
        points: [
          "Unusual sales patterns",
          "Revenue changes",
          "Product performance",
          "Regional comparisons",
          "Profit margin analysis",
        ],
      },
      {
        icon: "file",
        title: "Reports and Exports",
        summary: "Custom report generation, report preview and CSV and JSON exports.",
        points: ["Custom report generation", "Report preview", "CSV and JSON exports"],
      },
    ],
    tech: ["Next.js", "React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "pandas", "NumPy"],
    engineering: [
      "Full-stack application",
      "Background data processing",
      "PostgreSQL data storage",
      "pandas-powered analytics engine",
      "Secure authentication",
      "Per-user data isolation",
      "400+ backend tests",
    ],
    liveUrl: "https://creatrixpulse.vercel.app",
    caseStudyUrl: null,
  },
  {
    id: "sahayak-ai",
    number: "02",
    badge: "PROJECT 02 · HEALTHTECH",
    category: "HEALTHTECH / ARTIFICIAL INTELLIGENCE",
    name: ["SAHAYAK", "AI"],
    tagline: "Your AI health companion.",
    description:
      "Medical reports are often difficult to understand, and searching symptoms online can create unnecessary confusion. Sahayak uses Google's Gemini models to make healthcare information easier to understand through simple explanations and conversational assistance.",
    browserUrl: "sahayak",
    images: [
      {
        label: "Home",
        src: `${IMG_BASE}/sahayak-home.png`,
        alt: "Sahayak AI home screen (placeholder)",
        width: 1600,
        height: 1000,
      },
      {
        label: "Symptom Analyser",
        src: `${IMG_BASE}/sahayak-symptom-analyser.png`,
        alt: "Sahayak AI symptom analyser (placeholder)",
        width: 1600,
        height: 1000,
      },
    ],
    features: [
      {
        icon: "file",
        title: "Report Simplifier",
        summary: "Upload PDF, JPG and PNG medical reports and get plain-language summaries, key findings and general next-step information.",
        points: [
          "Upload PDF, JPG and PNG medical reports",
          "Generate plain-language summaries",
          "Highlight important findings",
          "Provide general next-step information",
        ],
      },
      {
        icon: "activity",
        title: "Symptom Analyser",
        summary: "Add multiple symptoms and view AI-generated possibilities with confidence scores and urgent-care warnings.",
        points: [
          "Add multiple symptoms",
          "Receive AI-generated possibilities",
          "View confidence scores",
          "Display other possible conditions",
          "Provide appropriate urgent-care warnings",
        ],
      },
      {
        icon: "message",
        title: "Sahayak AI Chat",
        summary: "Conversational health assistance by text or browser voice input, with Markdown-formatted responses.",
        points: [
          "Conversational health assistance",
          "Text-based questions",
          "Voice input through browser speech capabilities",
          "Markdown-formatted responses",
        ],
      },
    ],
    tech: ["React", "Vite", "JavaScript", "FastAPI", "Python", "Google Gemini API", "Pydantic"],
    safetyNote:
      "Sahayak is an informational aid, not a medical device. It does not diagnose or replace professional medical advice.",
    // No deployed URL exists in the project configuration yet — add it here to enable the button.
    liveUrl: "sahayakapi.vercel.app",
    caseStudyUrl: null,
  },
];

export const otherProjects = {
  eyebrow: "MORE CREATIONS",
  heading: "More things we've created.",
  description:
    "Different ideas. Different challenges. The same passion for building meaningful digital experiences.",
  items: [
    {
      id: "cedar-vale-hotel",
      number: "03",
      variant: "hospitality",
      category: "WEB DESIGN / DEVELOPMENT",
      name: "Cedar Vale Hotel",
      description:
        "A refined hotel website experience designed to communicate elegance, hospitality and a premium accommodation experience.",
      image: {
        src: `${IMG_BASE}/cedar-vale-hotel.png`,
        alt: "Cedar Vale Hotel website (placeholder)",
        width: 1600,
        height: 1000,
      },
      tech: [], // add confirmed technologies here
      liveUrl: "https://cedarvalehotel.vercel.app/",
    },
    {
      id: "ashvathha",
      number: "04",
      variant: "editorial",
      category: "CREATIVE DEVELOPMENT / FANPAGE",
      name: "Ashvathha",
      description:
        "A web experience dedicated to the world of Ashvathha, bringing its characters, lore and volumes together through an immersive fan-focused interface.",
      image: {
        src: `${IMG_BASE}/ashvathha.png`,
        alt: "Ashvathha fanpage (placeholder)",
        width: 1600,
        height: 1000,
      },
      tech: [], // add confirmed technologies here
      liveUrl: "https://ashvathha.vercel.app/",
    },
  ],
};

export const philosophy = {
  headingLines: ["We don't just", "build websites."],
  highlight: "WE BUILD EXPERIENCES.",
  description:
    "Every project starts with an idea. We bring together thoughtful design, engineering and execution to turn that idea into something useful, functional and meaningful.",
  principles: [
    { icon: "target", title: "Understand", text: "We understand the problem before writing the solution." },
    { icon: "pen", title: "Design", text: "We create experiences that are intuitive and visually polished." },
    { icon: "code", title: "Develop", text: "We build reliable and functional digital products." },
    { icon: "rocket", title: "Deliver", text: "We refine, optimize and deploy the final experience." },
  ],
};

export const finalCta = {
  headingLines: ["Have something in mind?", "Let's build it together."],
  description:
    "Your next idea could become our next project. Tell us what you're thinking, and let's make it happen.",
  button: "Start a Project",
  href: "/#contact",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/#about" },
  { label: "Projects", href: "/projects" },
  { label: "Our Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];
