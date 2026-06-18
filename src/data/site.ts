export const company = {
  name: "Software Integrations",
  short: "SI",
  city: "Cape Town, South Africa",
  email: "hello@softwareintegrations.co.za",
  phone: "+27 21 000 0000",
  address: "The Foundry, Cardiff Street, Green Point, Cape Town 8005",
  tagline: "We connect ideas, systems and revenue.",
  blurb:
    "A Cape Town software studio designing, building and integrating digital products that move businesses forward — from first prototype to production scale.",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Work", to: "/work" },
  { label: "Process", to: "/process" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const stats = [
  { value: 120, suffix: "+", label: "Products shipped" },
  { value: 14, suffix: "yrs", label: "Building software" },
  { value: 38, suffix: "M", label: "Users reached", prefix: "" },
  { value: 99.9, suffix: "%", label: "Uptime delivered" },
];

export type Service = {
  id: string;
  index: string;
  title: string;
  summary: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    id: "custom-software",
    index: "01",
    title: "Custom Software",
    summary:
      "Bespoke platforms engineered around your business — not the other way around.",
    description:
      "We design and build resilient web platforms, internal tools and SaaS products from the ground up, with architecture that scales as you grow.",
    features: [
      "Web & SaaS platforms",
      "Internal & operations tooling",
      "Domain-driven architecture",
      "Performance & scalability",
    ],
  },
  {
    id: "systems-integration",
    index: "02",
    title: "Systems Integration",
    summary:
      "Make your tools talk. We stitch fragmented systems into one fluent whole.",
    description:
      "Our namesake craft: connecting ERPs, CRMs, payment rails and third-party APIs into reliable, observable pipelines that remove manual work.",
    features: [
      "API design & orchestration",
      "ERP / CRM / payments",
      "Event-driven pipelines",
      "Legacy modernisation",
    ],
  },
  {
    id: "mobile",
    index: "03",
    title: "Mobile Apps",
    summary: "Native-grade iOS & Android experiences your users love to open.",
    description:
      "We craft cross-platform and native mobile apps with polished motion, offline-first data and store-ready release pipelines.",
    features: [
      "iOS & Android",
      "React Native & native",
      "Offline-first sync",
      "App store delivery",
    ],
  },
  {
    id: "ai",
    index: "04",
    title: "AI & Automation",
    summary: "Put intelligence to work — automations that compound over time.",
    description:
      "From LLM copilots to document pipelines and predictive workflows, we embed AI where it creates measurable leverage, safely.",
    features: [
      "LLM copilots & RAG",
      "Workflow automation",
      "Data & analytics",
      "Responsible deployment",
    ],
  },
  {
    id: "cloud",
    index: "05",
    title: "Cloud & DevOps",
    summary: "Infrastructure that stays up, ships fast and sleeps through the night.",
    description:
      "We set up cloud infrastructure, CI/CD and observability so your team can deploy with confidence and scale without surprises.",
    features: [
      "AWS / GCP / Azure",
      "CI/CD pipelines",
      "Observability & alerting",
      "Cost optimisation",
    ],
  },
  {
    id: "design",
    index: "06",
    title: "Product & UX Design",
    summary: "Interfaces with intent — research-led design that earns the click.",
    description:
      "Discovery, prototyping and design systems that turn complex requirements into experiences people understand instantly.",
    features: [
      "Product discovery",
      "Design systems",
      "Prototyping",
      "Usability testing",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  title: string;
  year: string;
  blurb: string;
  metrics: { value: string; label: string }[];
  tags: string[];
  accent: string;
};

export const work: CaseStudy[] = [
  {
    slug: "education-mobile-app",
    client: "Education product",
    category: "Education",
    title: "Mobile learning app for students and educators",
    year: "Mobile",
    blurb:
      "Built mobile product experiences for the education space, with careful attention to usability, reliability and the everyday rhythms of learners, teachers and administrators.",
    metrics: [
      { value: "Mobile", label: "Product delivery" },
      { value: "UX", label: "Learning flows" },
      { value: "Secure", label: "User data" },
    ],
    tags: ["Mobile", "Education", "Security"],
    accent: "#6D5EF8",
  },
  {
    slug: "telecommunications-platform",
    client: "Telecommunications",
    category: "Telecoms",
    title: "Software for high-volume telecommunications workflows",
    year: "Systems",
    blurb:
      "Worked in telecommunications environments where systems need to handle complex business rules, service workflows and dependable operational visibility.",
    metrics: [
      { value: "Scale", label: "Workflow volume" },
      { value: "Ops", label: "Service tooling" },
      { value: "Data", label: "Reporting" },
    ],
    tags: ["Integration", "Analytics", "Performance"],
    accent: "#4FA8FF",
  },
  {
    slug: "engineering-end-to-end-system",
    client: "Engineering team",
    category: "Engineering",
    title: "End-to-end system for engineering operations",
    year: "Platform",
    blurb:
      "Designed and built full workflow software for engineering teams, covering the path from operational requirements through delivery, data capture and ongoing system improvement.",
    metrics: [
      { value: "E2E", label: "System scope" },
      { value: "Ops", label: "Internal tooling" },
      { value: "Perf", label: "System tuning" },
    ],
    tags: ["Custom Software", "Integration", "Performance"],
    accent: "#FF8A5B",
  },
  {
    slug: "e-commerce-platform",
    client: "E-commerce",
    category: "Commerce",
    title: "Commerce features across checkout, payments and analytics",
    year: "Revenue",
    blurb:
      "Built e-commerce features where product experience, checkout confidence, payments, analytics and performance all have to work together to protect conversion.",
    metrics: [
      { value: "Pay", label: "Payment flows" },
      { value: "Track", label: "Analytics" },
      { value: "Fast", label: "Performance" },
    ],
    tags: ["Payments", "Analytics", "Performance"],
    accent: "#8B80FF",
  },
  {
    slug: "fitness-product",
    client: "Fitness product",
    category: "Fitness",
    title: "Digital fitness experiences for engagement and retention",
    year: "Product",
    blurb:
      "Worked on fitness product experiences that need clear user journeys, responsive mobile behavior, progress feedback and dependable day-to-day performance.",
    metrics: [
      { value: "Mobile", label: "User journeys" },
      { value: "Habit", label: "Engagement" },
      { value: "Perf", label: "Responsiveness" },
    ],
    tags: ["Mobile", "Performance", "Analytics"],
    accent: "#73BBFF",
  },
  {
    slug: "medical-software",
    client: "Medical product",
    category: "Medical",
    title: "Healthcare software with privacy, security and reliability in mind",
    year: "Sensitive",
    blurb:
      "Built in medical product contexts where software has to be careful with user trust, sensitive data, secure access and dependable operational behavior.",
    metrics: [
      { value: "Secure", label: "Access flows" },
      { value: "Care", label: "User trust" },
      { value: "Stable", label: "Reliability" },
    ],
    tags: ["Security", "Mobile", "Performance"],
    accent: "#FFA77E",
  },
];

export const process = [
  {
    no: "01",
    title: "Discover",
    desc: "We embed with your team to map the problem, the users and the constraints — then pressure-test the riskiest assumptions before a line of code is written.",
    points: ["Stakeholder workshops", "Technical discovery", "Success metrics"],
  },
  {
    no: "02",
    title: "Design",
    desc: "Architecture and experience are shaped together. Prototypes make the abstract tangible so we validate direction early and cheaply.",
    points: ["System architecture", "Interactive prototypes", "Design system"],
  },
  {
    no: "03",
    title: "Build",
    desc: "Senior engineers ship in tight, transparent sprints. You see working software every week, not slide decks.",
    points: ["Weekly increments", "Automated testing", "Continuous delivery"],
  },
  {
    no: "04",
    title: "Integrate",
    desc: "We connect the product into your wider ecosystem — payments, data, third parties — with observability baked in from day one.",
    points: ["API orchestration", "Data migration", "Monitoring & alerts"],
  },
  {
    no: "05",
    title: "Scale",
    desc: "After launch we stay on as partners, optimising performance, cost and roadmap as your usage grows.",
    points: ["Performance tuning", "Cost optimisation", "Roadmap partnership"],
  },
];

export const values = [
  {
    title: "Integration over isolation",
    desc: "Software shouldn't live on an island. We build with the whole ecosystem in mind.",
  },
  {
    title: "Senior by default",
    desc: "Your project is staffed by experienced engineers and designers — no hand-offs to juniors.",
  },
  {
    title: "Ship to learn",
    desc: "We move in small, reversible steps and let real usage steer the roadmap.",
  },
  {
    title: "Proudly Cape Town",
    desc: "Built at the foot of Table Mountain, delivering for clients across the globe.",
  },
];

export const testimonials = [
  {
    quote:
      "Experience across mobile apps, end-to-end systems and operational software in industries where reliability matters.",
    name: "Industry experience",
    role: "Education, telecoms and engineering",
  },
  {
    quote:
      "Hands-on feature work across payments, analytics, performance improvements and secure user flows.",
    name: "Feature experience",
    role: "Commerce, fitness and medical software",
  },
  {
    quote:
      "A practical mix of product thinking and engineering delivery, from mobile UX to backend integrations.",
    name: "Delivery experience",
    role: "Product, systems and integrations",
  },
];

export const techStack = [
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "React Native",
  "PostgreSQL",
  "AWS",
  "GCP",
  "Kubernetes",
  "Terraform",
  "GraphQL",
  "OpenAI",
];

export const clients = [
  "Education",
  "Telecommunications",
  "Engineering",
  "E-commerce",
  "Fitness",
  "Medical",
  "Payments",
  "Analytics",
];
