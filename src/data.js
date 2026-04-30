const DATA = {
  name: "Shani Kumar",
  tagline: "Building scalable, full-stack web experiences with the MERN stack.",
  bio: "I'm a passionate Full Stack Developer with 1+ years of experience designing and building end-to-end web applications. I love turning complex problems into clean, performant code — from database schema design to pixel-perfect UIs.",
  email: "shani2405sk@gmail.com",
  github: "https://github.com/shanikumar4",
  linkedin: "https://www.linkedin.com/in/shani-kumar-041177329/",
  whatsapp: "https://wa.me/9219392581",
  about: "I specialize in the MERN stack and have a strong passion for building products that are not just functional but also delightful to use. My approach blends solid engineering fundamentals with an eye for design, ensuring every project I ship is fast, scalable, and maintainable. I've worked with startups and indie founders to bring their ideas to life — from MVPs to production-ready platforms.",

  skills: [
    {
      category: "Frontend",
      icon: "⚛️",
      items: ["React.js", "JavaScript ES6+", "HTML5 / CSS3", "Redux Toolkit", "Tailwind CSS", "Framer Motion"],
    },
    {
      category: "Backend",
      icon: "🛠️",
      items: ["Node.js", "Express.js", "REST APIs", "Socket.io", "JWT Authentication", "Middleware Design"],
    },
    {
      category: "Database",
      icon: "🗄️",
      items: ["MongoDB", "Mongoose ODM", "Redis", "Firebase", "Indexing & Aggregations"],
    },
    {
      category: "Tools & DevOps",
      icon: "🚀",
      items: ["Git / GitHub", "Docker", "AWS EC2 / S3", "Postman", "Vercel", "Netlify"],
    },
  ],

  projects: [
    {
      title: "GolfGives",
      subtitle: "Golf · Charity · Subscription Platform",
      description:
        "A subscription-based platform where golfers submit weekly scores, enter cash prize draws, and seamlessly donate a percentage of their winnings to a charity of their choice. Built end-to-end with MERN stack — handling live draws, score tracking, and real-time donation flows for active users.",
      tags: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT", "Socket.io"],
      accent: "#4F8EF7",
      github: "https://github.com/shanikumar4/golfgives.git",
      live: "https://golfgives-olive.vercel.app/",
    },
    {
      title: "ShopEz",
      subtitle: "Full-Stack E-Commerce Platform",
      description:
        "A fully functional e-commerce platform built with the MERN stack. Features include product browsing, cart management, Stripe payment integration, JWT-based authentication, role-based admin dashboard, order tracking, Cloudinary image uploads, and a rule-based live chatbot for real-time user assistance.",
      tags: ["React", "Node.js", "MongoDB", "Express", "Stripe", "JWT", "Cloudinary", "Redux"],
      accent: "#00D4FF",
      github: "https://github.com/shanikumar4/ShopEz-Ecommerce-website.git",
      live: "#",
    },
    {
      title: "L&F",
      subtitle: "Lost & Found Web Platform",
      description:
        "A smart lost and found web application that lets users report lost items, post found items, and get matched via a real-time notification system. Features include item categorization, location tagging, image upload, JWT auth, and an admin moderation panel — built fully on the MERN stack.",
      tags: ["React", "Node.js", "MongoDB", "Express", "JWT", "Cloudinary", "Socket.io"],
      accent: "#A78BFA",
      github: "https://github.com/shanikumar4/-Lost-Found-Item-Management-System-Frontend-.git",
      live: "https://lf-society-8y64.onrender.com/",
    },
  ],

  testimonials: [
    {
      quote:
        "Shani delivered our full-stack platform on time with clean, well-documented code. His React and Node.js skills are top-notch.",
      name: "Rahul Mehta",
      role: "CTO",
      company: "TechVenture",
      initials: "RM",
      color: "#4F8EF7",
    },
    {
      quote:
        "He understood our requirements instantly and built a scalable, performant backend without any back-and-forth. Truly impressive.",
      name: "Priya Sharma",
      role: "Product Manager",
      company: "StartupHub",
      initials: "PS",
      color: "#00D4FF",
    },
    {
      quote:
        "Shani built our e-commerce site from scratch using MERN stack. Great attention to detail, delivered ahead of schedule.",
      name: "Aditya Nair",
      role: "Founder",
      company: "ShopEase",
      initials: "AN",
      color: "#A78BFA",
    },
    {
      quote:
        "His MongoDB schema design and API architecture saved us weeks of rework. Shani thinks like a senior engineer.",
      name: "Neha Gupta",
      role: "Lead Developer",
      company: "CodeCraft",
      initials: "NG",
      color: "#34D399",
    },
  ],

  experience: [
    {
      role: "Freelance MERN Developer",
      company: "Self-Employed",
      period: "Jan 2024 – Present",
      desc: "Building end-to-end web applications for startups and founders. Handling full project lifecycle from requirements to deployment.",
    },
    {
      role: "Web Development Team Member",
      company: "DevUp",
      period: "Jul 2024 – Dec 2025",
      desc: "Contributed building and maintaining club-based web apps using React and Node.js. Improved API response time by 40% through optimization.",
    },
    {
      role: "AI Intern",
company: "Interns Forge",
period: "Jul 2022 – Sep 2022",
desc: "Developed and implemented AI models, collaborated with team to build data-driven solutions and optimize model performance."
    },
    // {
    //   role: "Web Developer Trainee",
    //   company: "DigiCraft Labs",
    //   period: "Jun 2021 – Dec 2021",
    //   desc: "Learned full-stack fundamentals, contributed to internal tools using HTML, CSS, JavaScript, and basic Node.js backends.",
    // },
  ],

  techBadges: ["MongoDB", "Express.js", "React.js", "Node.js", "Socket.io", "Redis", "Docker", "AWS"],
};

export default DATA;
