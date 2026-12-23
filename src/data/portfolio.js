export const profile = {
  name: "Nayan Raj",
  logo: "NR",
  role: ["Backend Developer", "Cybersecurity", "AI Enthusiast"],
  tagline:
    "I'm a backend developer focused on building reliable, scalable systems that power modern applications. My enthusiasm lies in optimizing databases, APIs, and server-side logic to deliver seamless performance and intelligent functionality.",
  location: "Hazaribagh, Jharkhand, India",
  status: {
    degree: "BCA",
    semester: "5th Semester",
    cgpa: "8.15",
    year: "2027",
  },
  exploring: "Cloud & Agentic AI",
  email: "nayanraj200506@gmail.com",
  github: "https://github.com/Nayanraj1410",
  linkedin: "https://www.linkedin.com/in/nayan-raj-14d10",
  resume: "/resume.pdf",
};

export const about = {
  index: "01",
  title: "About",
  paragraph:
    "I'm a backend developer focused on building reliable, scalable systems that power modern applications. My enthusiasm lies in optimizing databases, APIs, and server-side logic to deliver seamless performance and intelligent functionality.",
  note: "I like systems that are boring in the best way — predictable, observable, and dependable under load.",
  facts: [
    { label: "Degree", value: "BCA" },
    { label: "Semester", value: "5th Semester" },
    { label: "CGPA", value: "8.15" },
    { label: "Graduation", value: "2027" },
    { label: "Location", value: "Hazaribagh, Jharkhand" },
    { label: "Exploring", value: "Cloud & Agentic AI" },
  ],
};

export const skills = {
  index: "02",
  title: "Skills",
  intro:
    "A working stack, not a logo wall. The tools I reach for when I'm building, debugging, and shipping server-side systems.",
  note: "Python is the primary language — it does most of the heavy lifting here.",
  categories: [
    {
      label: "Languages",
      code: "LANG",
      skills: [
        { name: "Java", icon: "coffee" },
        { name: "Python", icon: "file-code", primary: true },
        { name: "C", icon: "binary" },
        { name: "C++", icon: "code2" },
        { name: "Visual Basic", icon: "square-terminal" },
      ],
    },
    {
      label: "Backend & Web",
      code: "SVC",
      skills: [
        { name: "FastAPI", icon: "zap" },
        { name: "Node.js", icon: "server" },
        { name: "REST APIs", icon: "route" },
        { name: "DSA", icon: "network" },
      ],
    },
    {
      label: "Databases",
      code: "DB",
      skills: [
        { name: "Oracle", icon: "database" },
        { name: "MongoDB", icon: "leaf" },
      ],
    },
    {
      label: "Tools",
      code: "OPS",
      skills: [
        { name: "Git", icon: "git-branch" },
        { name: "GitHub", icon: "github" },
        { name: "Microsoft 365", icon: "layout-grid" },
        { name: "VS Code", icon: "square-terminal" },
      ],
    },
  ],
};

export const projects = {
  index: "03",
  title: "Projects",
  intro:
    "Two very different systems. One turns soil images and weather data into farming advice. The other lets AI agents make payments within strict, owner-defined limits.",
  featured: {
    number: "01",
    tag: "Featured Project",
    badge: "3rd Prize Winner",
    title: "AI Crop Advisory System",
    oneLiner:
      "Built an award-winning AI Crop Advisory System combining CNN soil classification, live weather data, and LLaMA-powered recommendations to support sustainable farming.",
    details: [
      "CNN-based soil classification using TensorFlow/Keras for image-based soil type detection.",
      "Live weather data via OpenWeather API and Groq-hosted LLaMA 3.1 for personalized crop advisory.",
    ],
    tech: ["Python", "TensorFlow/Keras", "OpenWeather API", "Groq-hosted LLaMA 3.1", "GitHub"],
    github: "https://github.com/17NitinRaj06/crop-advisory-system",
    diagram: {
      title: "system · crop-advisory",
      nodes: [
        { id: "soil", x: 120, y: 92, label: "soil image", kind: "in" },
        { id: "cnn", x: 318, y: 92, label: "cnn · keras", kind: "node" },
        { id: "soiltype", x: 516, y: 92, label: "soil type", kind: "node" },
        { id: "weather", x: 120, y: 268, label: "live weather", kind: "in" },
        { id: "openweather", x: 318, y: 268, label: "openweather api", kind: "node" },
        { id: "llama", x: 700, y: 180, label: "llama 3.1", kind: "core" },
        { id: "advisory", x: 898, y: 180, label: "advisory", kind: "out" },
      ],
      edges: [
        ["soil", "cnn"],
        ["cnn", "soiltype"],
        ["weather", "openweather"],
        ["soiltype", "llama"],
        ["openweather", "llama"],
        ["llama", "advisory"],
      ],
    },
  },
  secondary: {
    number: "02",
       title: "AgentUPI Vault",
    oneLiner:
      "A simulated UPI vault that lets AI agents spend money within owner-defined limits. 1st Prize, Google Cloud × SGSU Hackathon.",
    details:
      "FastAPI backend where a deterministic policy engine settles, holds for approval or blocks each agent payment. Money is stored in integer paise and moved in atomic Firestore transactions, with idempotency keys against double charges and an HMAC hash-chained, tamper-evident audit log. Agents connect over REST or MCP, and the owner monitors activity on a realtime React dashboard.",
    tech: ["Python", "FastAPI", "Firestore", "Cloud Run", "Firebase Auth", "React", "MCP"],
    github: "https://github.com/17NitinRaj06/AgentPay",
       diagram: {
      title: "system · agentupi-vault",
      nodes: [
        { id: "agent", x: 100, y: 180, label: "ai agent", kind: "in" },
        { id: "api", x: 300, y: 180, label: "rest · mcp", kind: "node" },
        { id: "rules", x: 520, y: 70, label: "owner policy", kind: "in" },
        { id: "engine", x: 520, y: 180, label: "policy engine", kind: "core" },
        { id: "settled", x: 730, y: 70, label: "settled", kind: "node" },
        { id: "pending", x: 730, y: 180, label: "needs approval", kind: "node" },
        { id: "blocked", x: 730, y: 290, label: "blocked", kind: "node" },
        { id: "audit", x: 910, y: 180, label: "audit log", kind: "out" },
      ],
      edges: [
        ["agent", "api"],
        ["api", "engine"],
        ["rules", "engine"],
        ["engine", "settled"],
        ["engine", "pending"],
        ["engine", "blocked"],
        ["settled", "audit"],
        ["pending", "audit"],
        ["blocked", "audit"],
      ],
    },
  },
};
export const achievements = {
  index: "04",
  title: "Achievements",
  intro:
    "A short record. The projects I'm proud of, the debating I still practice, and the sport I'll never stop playing.",
  timeline: [
      { year: "2026", label: "1st Prize, Digital Campus 2.0 Hackathon (Google Cloud × SGSU)" },
      { year: "2026", label: "1st Prize Badminton" },
      { year: "2026", label: "4th Place — College Debate" },
      { year: "2025", label: "3rd Prize — AI Crop Advisory System" },
      { year: "2025–26", label: "Kabaddi: 1st Prize (Sem 3 & 5), 2nd Prize (Sem 1)" },   
  ],
  note: "Core Committee Member — College",
};

export const contact = {
  index: "05",
  title: "Let's build something useful.",
  intro:
    "A project to plan, a system to design, or a question about the stack — my inbox is open.",
  links: [
    { label: "email", value: "nayanraj200506@gmail.com", href: "mailto:nayanraj200506@gmail.com", icon: "mail" },
    { label: "github", value: "github.com/Nayanraj1410", href: "https://github.com/Nayanraj1410", icon: "github" },
    { label: "linkedin", value: "linkedin.com/in/nayan-raj-14d10", href: "https://www.linkedin.com/in/nayan-raj-14d10", icon: "linkedin" },
  ],
};
