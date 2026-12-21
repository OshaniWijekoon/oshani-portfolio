// Site-wide content. Every value here comes from https://oshaniwijekoon-portfolio-ten.vercel.app/
// Project case studies live in content/projects/*.mdx.

export const site = {
  name: "Oshani Wijekoon",
  role: "UI/UX & Web Developer",
  avatar: "/images/oshani.png",
  location: "Sri Lanka",
  metaTitle: "Oshani Wijekoon — UI/UX & Web Developer",
  metaDescription: "Portfolio of Oshani Wijekoon, UI/UX & Web Developer.",
  resume: "/resume.pdf",

  hero: {
    heading: "World full of movement, focus on perspective",
    text: "As a UI/UX designer, I create digital experiences that challenge assumptions, simplify complexity, and leave a lasting impression",
  },

  contact: {
    email: "oshaniwijekoon28@gmail.com",
    phone: "+94 77 525 7094",
    phoneHref: "tel:+94775257094",
    whatsapp: "https://wa.me/94775257094",
    linkedin: "https://www.linkedin.com/in/oshani-wijekoon-81227b343",
    github: "https://github.com/OshaniWijekoon",
  },

  about: {
    title: "About Me",
    text: "I am a third-year Information Technology undergraduate passionate about UI/UX design, web development, and software engineering. I enjoy transforming unique ideas into intuitive, user-friendly, and visually appealing digital solutions that blend thoughtful aesthetics with seamless functionality across web and mobile platforms.",
  },

  services: [
    { icon: "design", title: "UI/UX Design", text: "Crafting experiences that users love, one pixel at a time." },
    { icon: "web", title: "Web Development", text: "Bringing designs to life through modern, responsive web solutions." },
    { icon: "software", title: "Software Engineering", text: "Building smart systems that solve real-world challenges with code." },
  ],

  skills: {
    title: "Skills",
    tagline: "design with purpose, building with precision",
    groups: [
      { icon: "frontend", name: "Frontend", items: ["HTML,CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind Css", "Angular", "Vue.js"] },
      { icon: "backend", name: "Backend", items: ["Express", "Spring Boot", "Node.js", "Django"] },
      { icon: "design", name: "Design", items: ["Figma", "Canva", "Prototyping"] },
      { icon: "tools", name: "Tools", items: ["GitHub", "Git", "AWS", "VS Code"] },
      { icon: "mobile", name: "Mobile Development", items: ["Kotlin"] },
      { icon: "database", name: "Database", items: ["MongoDB", "MySQL"] },
    ],
  },

  education: {
    title: "Education",
    present:
      "Currently a 3rd Year, 2nd Semester Information Technology Undergraduate, continuously developing technical, creative, and problem-solving skills while preparing for a career in software engineering and UI/UX design.",
    items: [{ title: "BSc (Hons) in IT Specializing Information Technology", place: "SLIIT", period: "2023 - 2027" }],
  },

  certifications: {
    title: "Certifications",
    note: "All Certificates Are Verifiable On My LinkedIn Profile",
    items: [
      { name: "Web Design for Beginners", issuer: "University of Moratuwa", logo: "/certs/uom.png" },
      { name: "Front-End Web Development", issuer: "University of Moratuwa", logo: "/certs/uom.png" },
      { name: "Python for Beginners", issuer: "University of Moratuwa", logo: "/certs/uom.png" },
      { name: "Python for Data Science and Machine Learning", issuer: "UniAthena", logo: "/certs/uniathena.png" },
      { name: "Data Scientist Course", issuer: "Simplilearn", logo: "/certs/simplilearn.png" },
      { name: "MongoDB Learning", issuer: "MongoDB University", logo: "/certs/mongodb.png" },
    ],
  },

  cv: {
    title: "Curriculum Vitae",
    text: "Explore my academic background, design projects, and technical experience.",
  },

  quote: "Good design is where empathy meets clarity — turning complex problems into effortless human experiences.",
  mission:
    "Bridging human-centered design and clean engineering to craft thoughtful, minimal, and accessible digital products with lasting impact.",

  projectsNote: "Find my all projects on GitHub",

  // Written for this site (not on the source site): steps follow the process Oshani describes in her case studies.
  toolsLabel: "Tools I work with:",
  statement: [
    "Good software starts before the first line of code. It starts with listening: who will use this, what they need to get done, and where they get stuck today.",
    "That's the part I care about most. I sit with the people asking for a product, turn a rough idea into clear flows, and carry it through design and code, explaining each decision in plain language along the way.",
    "Every project below started with a question about people, not pixels.",
  ],
  process: {
    title: "Step process",
    lead: "A clear workflow",
    text: "that keeps you involved from the first sketch to the final build.",
    steps: [
      { title: "Discovery", text: "We pin down your goals and map how people will move through the product." },
      { title: "Design system", text: "Colour, type and reusable components first, so every screen feels like one product." },
      { title: "Prototype", text: "Key flows become clickable prototypes we can test before any code is written." },
      { title: "Build", text: "The approved design becomes a fast, responsive build in React and Next.js." },
    ],
    cta: "Start a project",
  },

  contactSection: { title: "Contact Me", text: "Let's Work Together." },
  footer: "@2026 Created by Oshani Wijekoon",
} as const;
