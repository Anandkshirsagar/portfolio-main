export const personalInfo = {
    name: "Nagesh Bakre",
    title: "Architecting Scalable Frontend Systems.",
    initials: "NB",
    description:
        "4+ years of experience building scalable SPAs, reusable UI systems, and enterprise applications using React, Next.js, Vue, and TypeScript.",
};

export const projects = [
    {
        id: "ai-product-app",
        title: "AI Product App",
        description: "Built a modern AI-powered product platform with intelligent search, dynamic categorization, and an admin dashboard for managing product data and recommendations.",
        tech: ["Next.js", "Tailwind", "AI"],
        // live: '#',
    },
    {
        id: "client-dashboard",
        title: "Enterprise Client Dashboard",

        description:
            "Designed and developed a scalable client dashboard with authentication flows and dynamic UI, integrated with Adobe Experience Manager (AEM) for content-driven experiences.",

        impact: [
            "Built a fully functional SPA with login, registration, and authenticated dashboard views",
            "Implemented reusable UI components and responsive layout system",
            "Ensured accessibility compliance (WCAG 2.1) and cross-device compatibility",
            "Collaborated with backend teams to define API contracts and data flow"
        ],

        tech: ["React.js", "TypeScript", "Tailwind CSS", "SCSS", "AEM"],

        live: "https://www.marsh.com/dashboard/auth/login",
        // featured: true
    },
    {
        id: "spa-platform",
        title: "Multi-Business SPA Platform",

        description:
            "Architected and developed a Vue.js-based SPA integrated with AEM to deliver dynamic content across multiple business units.",

        impact: [
            "Enabled scalable content delivery across 6+ business units",
            "Built reusable component library improving development efficiency",
            "Standardized UI patterns reducing layout inconsistencies",
            "Optimized performance using lazy loading and asset optimization"
        ],

        tech: ["Vue.js", "TypeScript", "SCSS", "Nunjucks", "Gulp", "AEM"],

        live: "https://www.marsh.com/en-gb/home.html",

        featured: true
    },
    {
        id: "movie-app",
        title: "Movie Discovery App",

        description:
            "Developed a responsive movie discovery application integrating third-party APIs with optimized data fetching and caching strategies.",

        impact: [
            "Reduced API calls by 75% using local storage caching",
            "Improved performance and enabled offline browsing experience",
            "Built responsive UI with dynamic filtering and category browsing"
        ],

        tech: ["Vue.js", "TypeScript", "REST API", "SCSS"],

        // live: "#",

        featured: false
    },
    {
        id: "portfolio",

        title: "Premium Developer Portfolio",

        description:
            "Designed and developed a high-performance personal portfolio showcasing projects, architecture thinking, and frontend engineering capabilities with modern UI and animation system.",

        impact: [
            "Built using Next.js App Router with scalable component architecture",
            "Implemented premium UI/UX with Tailwind CSS and micro-interactions",
            "Optimized performance and SEO for fast load times and discoverability",
            "Integrated responsive design ensuring seamless experience across devices"
        ],

        tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],

        live: "#", // replace with actual

        featured: true
    },
];

export const footerInfo = {
  name: "Nagesh Bakre",
  title: "Frontend Developer",
  description:
    "I build scalable, high-performance web applications with clean UI and strong architecture.",

  contact: {
    phone: "tel:+919604592254",
    email: "mailto:nageshbakre1702@gmail.com",
    linkedin: "https://linkedin.com/in/nagesh-bakre",
  },
};