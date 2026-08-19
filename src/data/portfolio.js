export const personalInfo = {
  name: "Hari om pandey",
  role: "Frontend Developer / Student Developer",
  college: "SVIET (Swami Vivekanand Institute of Engineering and Technology)",
  location: "Rajpura, Punjab",
  email: "hariompandey7765@gmail.com",
  github: "https://github.com/hariom7765",
  linkedin: "https://linkedin.com/in/hariom7765",
  resume: "#",
  shortBio: "Passionate Student Developer focused on building clean, intuitive, and responsive frontend applications with React & Tailwind CSS.",
};

export const aboutData = {
  whoIAm: "I am Hari om pandey, a dedicated Frontend Developer and Student Developer based in Rajpura, Punjab.",
  studying: "Currently pursuing my degree at SVIET (Swami Vivekanand Institute of Engineering and Technology), Rajpura, Punjab.",
  technicalInterests: "Deeply interested in modern web development, UI/UX aesthetics, component-driven design systems, and responsive web design.",
  currentlyLearning: "Actively enhancing skills in advanced React patterns, client-side performance optimization, and scalable CSS architectures.",
  projectTypes: "Building modern single-page applications, interactive frontend web tools, responsive portfolio sites, and dynamic web interfaces.",
  careerGoals: "Seeking junior frontend developer roles, developer internships, and collaborative open-source opportunities to solve real-world problems through code."
};

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export const skillsData = [
  {
    category: "Languages",
    skills: [
      { name: "JavaScript", level: "Advanced", icon: "Code2" },
      { name: "Python", level: "Intermediate", icon: "Terminal" },
      { name: "Java", level: "Intermediate", icon: "FileCode" },
      { name: "C++", level: "Intermediate", icon: "Cpu" }
    ]
  },
  {
    category: "Frontend",
    skills: [
      { name: "HTML5", level: "Advanced", icon: "Layout" },
      { name: "CSS3", level: "Advanced", icon: "Palette" },
      { name: "React.js", level: "Advanced", icon: "Atom" },
      { name: "Tailwind CSS", level: "Advanced", icon: "Wind" }
    ]
  },
  {
    category: "Tools & Workflow",
    skills: [
      { name: "Git", level: "Intermediate", icon: "GitBranch" },
      { name: "GitHub", level: "Advanced", icon: "Github" },
      { name: "VS Code", level: "Advanced", icon: "Monitor" },
      { name: "Figma", level: "Intermediate", icon: "Figma" }
    ]
  }
];

export const projectsData = [
  {
    id: 1,
    title: "Personal Developer Portfolio",
    description: "A modern, highly responsive developer portfolio built with React.js and Tailwind CSS featuring dynamic section navigation, sleek dark glassmorphism theme, and interactive project cards.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Lucide React"],
    github: "https://github.com/hariom7765",
    demo: "#",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    title: "Interactive Task & Goal Tracker",
    description: "A clean frontend task management web application allowing users to organize daily objectives, filter tasks by priority, and persist progress in local storage.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/hariom7765",
    demo: "#",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    title: "Weather & Climate Dashboard",
    description: "A responsive single-page web dashboard showcasing weather statistics, interactive UI components, and forecast displays with tailored CSS visual effects.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/hariom7765",
    demo: "#",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80"
  }
];

export const educationData = [
  {
    degree: "Undergraduate / Student Developer",
    college: "Swami Vivekanand Institute of Engineering and Technology (SVIET)",
    location: "Rajpura, Punjab",
    status: "Currently Pursuing",
    highlights: [
      "Focusing on Computer Science & Engineering core concepts.",
      "Actively developing frontend projects using React and modern CSS.",
      "Participating in coding events, technical workshops, and team projects."
    ]
  }
];

// Optional achievements list - leave empty array if none provided to cleanly hide section
export const achievementsData = [];
