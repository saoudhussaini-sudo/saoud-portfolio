export const projectsData = [
  {
    id: "01",
    slug: "ai-automation-platform",
    title: "AI Automation Platform",
    subtitle: "Intelligent autonomous pipeline orchestrator and workflow engine",
    tagline: "Turn a written instruction into a workflow, then follow each step as it runs.",
    year: "2026",
    category: "AI & Automation",
    tags: ["Python", "FastAPI", "LLM APIs", "React", "Tailwind CSS", "Redis"],
    techStack: [
      "Python 3.12",
      "FastAPI",
      "React",
      "TypeScript",
      "LangChain",
      "Redis Queue",
      "Tailwind CSS",
    ],
    coverImage: "./projects/automation.svg",
    githubUrl: "https://github.com/saoudhussaini-sudo",
    overview:
      "I built a workflow editor for repetitive tasks such as collecting data from an API on a schedule. A user describes the job in plain language, reviews the steps and watches the run unfold.",
    challenge:
      "Every service expects different inputs. When one step fails, the user needs to see what happened without rerunning steps that already worked.",
    solution:
      "I used a language model to map requests to tasks. Python workers pull those tasks from a Redis queue and send progress updates back to the editor.",
    keyFeatures: [
      {
        title: "Autonomous Prompt-to-Pipeline",
        description:
          "Natural language translation into deterministic DAG task graphs with conditional branching and fallback nodes.",
      },
      {
        title: "Real-time Telemetry & Logs",
        description: "Follow worker output and intermediate results as they arrive over WebSockets.",
      },
      {
        title: "Resilient Retry Mechanisms",
        description:
          "Exponential backoff policies and dead-letter queues to safeguard against upstream API rate limits.",
      },
      {
        title: "Dynamic Visual Canvas",
        description:
          "Drag-and-drop reactive graph visualizer with live state feedback and step-by-step debugging.",
      },
    ],
    architecture: [
      "FastAPI asynchronous backend with OpenAPI spec auto-generation",
      "Redis Queue (RQ) distributed worker pool with task prioritization",
      "React + TypeScript modern reactive UI with Framer Motion transitions",
      "OAuth2 token lifecycle manager with encrypted credential vault",
    ],
    developmentProcess: [
      "Mapped the steps developers repeat when scheduling jobs and transforming API data.",
      "Engineered core DAG execution engine in Python with strict type safety and dry-run simulation mode.",
      "Integrated modern LLM function calling to convert unstructured human directives into validated JSON configurations.",
      "Added live progress updates and tested how the editor handles failed steps.",
    ],
  },
  {
    id: "02",
    slug: "attendease-smart-management",
    title: "AttendEase",
    subtitle: "Enterprise-grade smart attendance & resource tracking application",
    tagline: "Check in with a rotating QR code and keep attendance records in one place.",
    year: "2025",
    category: "Full-Stack",
    tags: ["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL", "Analytics"],
    techStack: [
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Prisma",
    ],
    coverImage: "./projects/attendease.svg",
    githubUrl: "https://github.com/saoudhussaini-sudo",
    overview:
      "AttendEase replaces paper registers with a check-in flow and a shared dashboard. Staff can review attendance, spot unusual records and export reports.",
    challenge:
      "Manual registers are slow to check. Duplicate entries and missing records can be difficult to trace across departments.",
    solution:
      "I paired a rotating QR code with verification checks. Role-based access gives coordinators a view of their groups, and the database checks for duplicate entries.",
    keyFeatures: [
      {
        title: "Sub-second Verification",
        description:
          "Dynamic rotating QR tokens and multi-factor location geofencing preventing proxy attendance.",
      },
      {
        title: "Granular Role Hierarchy",
        description:
          "Custom permission sets for Administrators, Department Leads, Supervisors, and Standard Members.",
      },
      {
        title: "Automated Report Dispatch",
        description:
          "Scheduled cron jobs delivering attendance analytics and anomaly alerts directly to stakeholders.",
      },
      {
        title: "Offline-First Sync",
        description:
          "Client-side IndexedDB caching enabling intermittent connectivity check-ins with background replay.",
      },
    ],
    architecture: [
      "Modular React UI with responsive typography and accessible form controls",
      "RESTful API layer with JWT authentication and rate limiting",
      "Normalized PostgreSQL database schema with Prisma ORM migrations",
      "Automated PDF generation pipeline using headless rendering engines",
    ],
    developmentProcess: [
      "Conducted domain interviews with university department coordinators and project managers.",
      "Designed the check-in flow and dashboard in Figma.",
      "Implemented transactional database queries ensuring zero double-entry conflicts during peak morning hours.",
      "Deployed to production infrastructure with automated database backups and monitoring.",
    ],
  },
  {
    id: "03",
    slug: "event-horizon-astrophysics-sim",
    title: "Event Horizon",
    subtitle: "Interactive 3D astrophysical Schwarzschild black hole & relativistic optics renderer",
    tagline: "Explore how a black hole bends light in a real-time WebGL simulation.",
    year: "2025",
    category: "Creative Tech",
    tags: ["Three.js", "WebGL", "GLSL Shaders", "React Fiber", "Mathematics"],
    techStack: ["Three.js", "React Three Fiber", "GLSL", "WebGL 2.0", "Framer Motion", "Vite"],
    coverImage: "./projects/eventhorizon.svg",
    liveUrl: "https://saoudhussaini-sudo.github.io/event-horizon/",
    githubUrl: "https://github.com/saoudhussaini-sudo/event-horizon",
    overview:
      "Event Horizon is an interactive model of light around a black hole. You can orbit the scene, adjust the accretion disk and see the effect of gravitational lensing.",
    challenge:
      "Tracing curved light paths is expensive. I wanted the scene to remain responsive while the viewer moved the camera.",
    solution:
      "I wrote GLSL shaders that approximate curved paths and adjust the rendering detail to the device. React controls pass changes directly to the simulation.",
    keyFeatures: [
      {
        title: "Relativistic Raymarching",
        description:
          "Custom shader simulating gravitational light bending around the Schwarzschild event horizon.",
      },
      {
        title: "Doppler Beaming & Blue Shift",
        description: "Physically accurate luminosity variations across the rotating accretion disk.",
      },
      {
        title: "Dynamic Control Console",
        description:
          "Tweak black hole mass, spin parameter, accretion disk density, and gravitational lensing index.",
      },
      {
        title: "High-DPI Adaptive LOD",
        description:
          "Adjusts rendering resolution to keep the scene responsive on different devices.",
      },
    ],
    architecture: [
      "Custom GLSL fragment shader executing per-pixel curved geodesic integration",
      "React Three Fiber integration for declarative camera and scene management",
      "Post-processing pipeline handling bloom, chromatic aberration, and noise grain",
    ],
    developmentProcess: [
      "Studied astrophysical publications on Kerr and Schwarzschild metric light ray calculations.",
      "Prototyped numerical differential equations in Python and ported them to optimized GLSL shaders.",
      "Tuned procedural volumetric noise for realistic accretion gas swirls.",
      "Published the simulation and source code so other people can explore the model.",
    ],
  },
  {
    id: "04",
    slug: "internscout-talent-engine",
    title: "InternScout",
    subtitle: "AI-driven technical opportunity scanner and intelligent matchmaker",
    tagline: "Compare internship listings with the skills in a developer’s profile.",
    year: "2025",
    category: "Developer Tools",
    tags: ["Next.js", "TypeScript", "Python", "Web Scraping", "Prisma", "Tailwind CSS"],
    techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Python Scrapy", "Prisma", "OpenAI API"],
    coverImage: "./projects/internscout.svg",
    githubUrl: "https://github.com/saoudhussaini-sudo/internscout",
    overview:
      "I built InternScout to put software internships from different career pages into a single, searchable feed. Each listing is compared with the developer’s skills and projects.",
    challenge:
      "Similar roles appear under different titles. It takes time to compare their requirements, especially when listings are duplicated or expired.",
    solution:
      "A Python pipeline normalizes listings and filters duplicates. The matching step compares the meaning of the requirements with the skills in a profile, then ranks the results.",
    keyFeatures: [
      {
        title: "Automated Ingestion Pipeline",
        description:
          "Scheduled daily scrapers capturing verified listings from top tech company ATS systems.",
      },
      {
        title: "Semantic Skill Matcher",
        description:
          "Matches developer GitHub repos and technical proficiencies with job requirements.",
      },
      {
        title: "Tailored Resume Bullet Generator",
        description: "Suggests quantifiable project bullet points based on candidate experience.",
      },
      {
        title: "Instant Discord / Telegram Webhooks",
        description: "Instant push notifications when high-match opportunities go live.",
      },
    ],
    architecture: [
      "Next.js App Router for server-side rendering and search indexing",
      "Scheduled Python workers that collect and normalize job listings",
      "Vector embeddings and similarity search module",
      "PostgreSQL database with indexed search vectors",
    ],
    developmentProcess: [
      "Identified repetitive friction in software internship search workflows among university peers.",
      "Built a Next.js interface with keyboard navigation and filters.",
      "Created resilient data validation layers filtering spam, expired links, and duplicate postings.",
      "Open-sourced on GitHub with detailed documentation for self-hosting.",
    ],
  },
]
export type ProjectCaseStudy = (typeof projectsData)[number]
