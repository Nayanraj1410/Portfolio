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
    "Two very different systems. One routes pixels through a neural net and weather data into farming advice. The other routes passengers through a booking flow using nothing but POSIX shell and text files.",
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
    title: "Bus Ticket Booking System",
    oneLiner:
      "Developed a modular shell-script based Bus Ticket Booking System with automated fare, seat management, and text-file data storage.",
    details:
      "POSIX shell-script system replacing manual booking with a menu-driven workflow — add/search buses, book tickets with auto fare/seat calculation, payments, cancellations. Data stored in linked .txt files. Modular 4-script design with an ER model.",
    tech: ["POSIX Shell", "Text Files", "CLI", "ER Modeling"],
    github: "https://github.com/Nayanraj1410/BUS-TICKET-BOOKING-SYSTEM",
    terminal: [
      { prompt: true, text: "./busbook.sh" },
      { text: "busbook  v1.4   —   menu-driven booking" },
      { text: "" },
      { prompt: true, text: "book  seat:17  route:DUMKA  fare:420" },
      { text: "status: confirmed   →   record appended" },
      { prompt: true, text: "ls ./data/" },
      { text: "buses.txt   routes.txt   bookings.txt" },
      { text: "" },
      { cursor: true },
    ],
  },
  tertiary: {
    number: "03",
    title: "AgentUPI Vault",
    oneLiner:
      "A simulated UPI vault that lets AI agents spend money within owner-defined limits. 1st Prize, Google Cloud × SGSU Hackathon.",
    details:
      "FastAPI backend where a deterministic policy engine settles, holds for approval or blocks each agent payment. Money is stored in integer paise and moved in atomic Firestore transactions, with idempotency keys against double charges and an HMAC hash-chained, tamper-evident audit log. Agents connect over REST or MCP, and the owner monitors activity on a realtime React dashboard.",
    tech: ["Python", "FastAPI", "Firestore", "Cloud Run", "Firebase Auth", "React", "MCP"],
    github: "https://github.com/17NitinRaj06/AgentPay",
    terminal: [
      { prompt: true, text: "agent.pay  amount:₹250" },
      { text: "decision: SETTLED   →   ledger + audit written" },
      { text: "" },
      { prompt: true, text: "agent.pay  amount:₹400" },
      { text: "decision: PENDING_APPROVAL   →   funds held" },
      { text: "" },
      { prompt: true, text: "agent.pay  amount:₹900" },
      { text: "decision: BLOCKED   →   EXCEEDS_MAX_PER_TXN" },
      { text: "" },
      { cursor: true },
    ],
  },
};
export const achievements = {
  index: "04",
  title: "Achievements",
  intro:
    "A short record. The projects I'm proud of, the debating I still practice, and the sport I'll never stop playing.",
  timeline: [
    { year: "2025", label: "3rd Prize — AI Crop Advisory System" },
    { year: "2025", label: "College-level Debate Winner" },
    { year: "2024–27", label: "Kabaddi Champion" },
    { year: "2026", label: "Badminton Winner" },
    { year: "2026", label: "1st Prize, Digital Campus 2.0 Hackathon (Google Cloud × SGSU), 2026" },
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
