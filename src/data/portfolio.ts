export const portfolio = {
  name: "Eyob Tilahun",
  role: "Full-Stack Developer",
  headline: "Building modern web applications with thoughtful user experiences.",
  email: "your-email@example.com",

  intro: [
    "I'm a full-stack developer who enjoys turning ideas into useful, reliable, and intuitive digital experiences. I work across the frontend and backend, building applications that are not only functional but also enjoyable to use.",
    "My experience includes developing responsive interfaces, designing REST APIs, implementing authentication, working with databases, and building real-time features. I enjoy understanding how the different parts of an application fit together rather than focusing on just one layer.",
    "I learn by building. From project management platforms to real-time communication applications, my projects have helped me develop a practical understanding of application architecture, state management, performance, and user experience.",
    "I'm always exploring better ways to build software, improve my engineering skills, and create applications that solve real problems."
  ],

  social: {
    github: "https://github.com/eyobWebDev",
    linkedin: "https://www.linkedin.com/",
    twitter: "https://x.com/"
  },

  skills: {
    frontend: [
      { name: "React", icon: "react" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Vite", icon: "vite" },
      { name: "Zustand", icon: "zustand" }
    ],
    backend: [
      { name: "Node.js", icon: "node" },
      { name: "Express", icon: "express" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Python", icon: "python" },
      { name: "Django", icon: "django" },
      { name: "Socket.IO", icon: "socket" }
    ]
  },

  experience: [
    {
      period: "ONGOING",
      title: "Independent Full-Stack Developer",
      company: "Personal Projects",
      description:
        "Designing and developing full-stack applications, from planning and interface design to backend APIs, database integration, authentication, and deployment.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express",
        "MongoDB",
        "PostgreSQL"
      ]
    }
  ],

  projects: [
    {
      number: "01",
      name: "TaskFlow",
      type: "Project Management",
      description:
        "A project and task management platform where teams can organize workspaces, manage projects, assign tasks, track milestones, and collaborate through real-time notifications.",
      technologies: [
        "React",
        "Node.js",
        "MongoDB",
        "Zustand",
        "Socket.IO"
      ],
      image: "/src/assets/task-flow.PNG",
      link: "https://task-flow-red-pi.vercel.app/",
      github: "https://github.com/eyobWebDev/Task-Flow"
    },
    {
      number: "02",
      name: "MERN Chat App",
      type: "Real-time Communication",
      description:
        "A real-time messaging application featuring user authentication, conversations, and instant communication powered by Socket.IO.",
      technologies: [
        "React",
        "Express",
        "MongoDB",
        "Socket.IO",
        "JWT"
      ],
      image: "/src/assets/chat-me.PNG",
      link: "",
      github: "https://github.com/eyobWebDev/MernChatApp"
    },
    {
      number: "03",
      name: "Mini Kanban",
      type: "Productivity Application",
      description:
        "A lightweight Kanban application for organizing tasks into workflow columns, with interactive task management and a responsive interface.",
      technologies: [
        "React",
        "TypeScript",
        "Zustand",
        "Tailwind CSS"
      ],
      image: "/src/assets/mini-kanban.PNG",
      link: "",
      github: ""
    }
  ],

  writing: [] as {
    title: string;
    description: string;
    link: string;
  }[]
};