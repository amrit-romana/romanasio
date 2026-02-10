// Portfolio Configuration
// Edit this file to customize your portfolio

const portfolioConfig = {
    // Basic Information
    name: "Your Name",
    title: "Creative Developer & Designer",
    description: "Crafting beautiful, functional digital experiences",
    
    // Contact Information
    contact: {
        email: "hello@example.com",
        phone: "+1 (555) 123-4567",
        location: "San Francisco, CA"
    },
    
    // Social Links
    social: {
        github: "https://github.com",
        linkedin: "https://linkedin.com",
        twitter: "https://twitter.com",
        codepen: "https://codepen.io"
    },
    
    // Color Theme
    colors: {
        primary: "#6366f1",        // Main accent color
        secondary: "#ec4899",      // Secondary accent
        accent: "#8b5cf6",         // Additional accent
        darkBg: "#0f172a",         // Dark background
        lightBg: "#f8fafc",        // Light background
        darkText: "#1e293b",       // Dark text
        lightText: "#94a3b8"       // Light text color
    },
    
    // Projects
    projects: [
        {
            title: "E-Commerce Platform",
            description: "Full-stack e-commerce solution with real-time inventory management",
            gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            tags: ["React", "Node.js", "MongoDB"],
            link: "#"
        },
        {
            title: "Analytics Dashboard",
            description: "Interactive data visualization dashboard with real-time metrics",
            gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
            tags: ["Vue.js", "D3.js", "Firebase"],
            link: "#"
        },
        {
            title: "Social Media App",
            description: "Modern social platform with real-time notifications",
            gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
            tags: ["Flutter", "Firebase", "Cloud Functions"],
            link: "#"
        },
        {
            title: "Content Management System",
            description: "Headless CMS with advanced content editing",
            gradient: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
            tags: ["Next.js", "GraphQL", "Postgres"],
            link: "#"
        },
        {
            title: "Mobile Fitness App",
            description: "Comprehensive fitness tracking with workout plans",
            gradient: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
            tags: ["React Native", "AWS", "Stripe"],
            link: "#"
        },
        {
            title: "AI Chatbot Platform",
            description: "Intelligent chatbot with NLP capabilities",
            gradient: "linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%)",
            tags: ["Python", "TensorFlow", "API"],
            link: "#"
        }
    ],
    
    // Skills
    skills: {
        frontend: [
            { name: "React & Vue", level: 95 },
            { name: "JavaScript & TypeScript", level: 98 },
            { name: "CSS & Animations", level: 92 }
        ],
        backend: [
            { name: "Node.js & Express", level: 90 },
            { name: "Databases", level: 88 },
            { name: "APIs & Integration", level: 93 }
        ],
        tools: [
            { name: "Git & DevOps", level: 85 },
            { name: "UI/UX Design", level: 87 },
            { name: "Cloud Services", level: 89 }
        ]
    },
    
    // About Information
    about: {
        intro: "A full-stack developer with 5+ years of experience",
        description: "I'm passionate about clean code, modern design, and creating amazing digital experiences that make a real impact.",
        features: [
            {
                number: "01",
                title: "Who I Am",
                description: "A full-stack developer with 5+ years of experience in creating web applications and digital solutions."
            },
            {
                number: "02",
                title: "What I Do",
                description: "I design and develop stunning web applications that combine beautiful aesthetics with powerful functionality."
            },
            {
                number: "03",
                title: "My Approach",
                description: "I believe in collaborative partnerships with clients to create solutions that drive real results."
            }
        ]
    },
    
    // SEO Metadata
    seo: {
        title: "Premium Portfolio | Creative Developer",
        description: "Showcasing my best work in web development, design, and digital solutions",
        keywords: "portfolio, developer, web design, full-stack, react, javascript",
        author: "Your Name",
        og: {
            image: "https://example.com/og-image.jpg",
            url: "https://yourportfolio.com"
        }
    },
    
    // Animation Settings
    animations: {
        enabled: true,
        duration: 0.3,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)"
    },
    
    // Feature Flags
    features: {
        darkMode: true,
        smoothScroll: true,
        parallax: true,
        animations: true,
        contactForm: true,
        socialLinks: true
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioConfig;
}

// Usage example:
// console.log(portfolioConfig.name); // "Your Name"
// console.log(portfolioConfig.contact.email); // "hello@example.com"
