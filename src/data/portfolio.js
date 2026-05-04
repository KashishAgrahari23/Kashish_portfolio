export const profile = {
  name: "Kashish Agrahari",
  short: "Kashish",
  role: "Full Stack Developer",
  tagline: "Building scalable MERN applications with real-time systems and integrating AI-driven features like RAG pipelines.",
  email: "kashishagrahari23@gmail.com",
  phone: "8707299171",
  location: "Lucknow , Up ,India",
  resumeUrl: "/KashishAgrahari_Resume.pdf",
  socials: {
    github: "https://github.com/KashishAgrahari23",
    linkedin: "https://www.linkedin.com/in/kashish-agrahari-0149862a8/",
    leetcode: "https://leetcode.com/u/KashishAgrahari/",
  },
};

export const about = {
  intro:
    "Full Stack Developer specializing in the MERN stack with experience building scalable, real-time, and production-ready applications.",
  body:
    "I primarily work with MongoDB, Express, React, and Node.js to build end-to-end applications with clean architecture and high performance. Alongside backend and frontend development, I have hands-on experience integrating AI features like RAG pipelines and semantic search into real-world applications.",
  highlights: [
    { label: "Stack", value: "MERN + GEN AI" },
    { label: "Focus", value: "RAG & APIs" },
    { label: "Education", value: "BCA, SRMU" },
    { label: "Open to", value: "Full-time roles" },
  ],
};

export const experience = [
  {
    company: "Masai School",
    role: "Instructional Associate (Full-Stack Developer)",
    period: "Jan 2025 - Dec 2025",
    location: "Bangalore , Karnataka",
    bullets: [
      "Developed the Block Plan Scheduler, a MERN-based platform to generate and manage clash-free academic block plans for students, instructors, and IAs.",
      "Built and maintained backend APIs, role-based workflows, and core application features.",
      "Worked on a RAG-based AI solution within the SAL platform for document-driven query resolution.",
      "Mentored students and conducted technical interviews as part of internal initiatives.",
    ],
    tags: ["React", "Node.js", "Express", "RAG", "MongoDB"],
  },
  {
    company: "InternPe",
    role: "Web Development Intern",
    period: "Jun 2024 - Sep 2024",
    location: "Lucknow, Uttar Pradesh",
    bullets: [
      "Developed responsive web applications using JavaScript and React, focusing on performance and usability.",
      "Built and optimized UI components to improve rendering efficiency and user experience.",
      "Worked on multiple mini-projects to strengthen frontend development and API integration skills.",
      "Gained hands-on experience with Git and real-world development workflows.",
    ],
    tags: ["HTML" , "CSS" ,"React", "JavaScript", "Frontend", "Git"],
  },
];

export const projects = [
  {
    title: "MeshTalk",
    subtitle: "Real-Time Chat Application",
    description:
      "A scalable real-time chat platform built with MERN and WebSockets, featuring JWT authentication, Redis-based rate limiting, RabbitMQ for async processing, and Cloudinary media handling.",
    tags: ["Next.js", "MongoDB", "Express", "Node.js",  "WebSockets", "Redis", "RabbitMQ", "Cloudinary", "JWT" , "Docker"],
    link: "https://github.com/KashishAgrahari23/Mesh_Talk",
    accent: "from-fuchsia-500 to-purple-500",
  },
  {
    title: "DocSense",
    subtitle: "RAG-Based Document Intelligence",
    description:
      "Retrieval-Augmented Generation system that lets users upload PDFs/DOCX files and ask natural-language questions answered strictly from document content. Semantic search via embeddings and a Chroma vector DB through a LangChain pipeline.",
    tags: ["Next.js", "LangChain", "ChromaDB", "Clerk", "RAG"],
    link: "https://github.com/KashishAgrahari23/Doc_Sense",
    accent: "from-cyan-500 to-blue-500",
  },
  {
    title: "Block Plan Scheduler",
    subtitle: "Internal at Masai School",
    description:
      "MERN-based scheduling platform generating clash-free academic block plans across students, instructors, and IAs. Role-based workflows, conflict detection, and admin dashboards.",
    tags: ["MongoDB", "Express", "React", "Node.js", "REST" , "TypeScript"],
    link: "#",
    accent: "from-pink-500 to-rose-500",
  },
];

export const skills = [
  {
    group: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    group: "Frameworks & Libraries",
    items: ["React", "Next.js", "Node.js", "Express.js", "Socket.io"],
  },
  {
    group: "AI & GenAI",
    items: ["LangChain", "RAG", "NLP", "Vector Databases", "LLM Integration"],
  },
  {
    group: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL", "ChromaDB", "Redis"],
  },
  {
    group: "Tools & DevOps",
    items: ["Docker", "Git", "Postman", "AWS", "RabbitMQ"],
  },
];

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];
