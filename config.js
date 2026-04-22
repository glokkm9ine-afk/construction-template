// ============================================
// CLIENT TEMPLATE CONFIGURATION
// ============================================
// Edit this file to customize the website for your client.
// All content is in one place — no need to touch index.html.
// ============================================

const CLIENT = {

    // --- BRANDING ---
    brand: {
        name: "Apex Construction",
        logo: "APEX",
        tagline: "Building Excellence That Lasts Generations",
    },

    // --- CONTACT INFO ---
    contact: {
        phone: "+1 303 555-1234",
        whatsapp: "13035551234",
        email: "info@apexconstruction.com",
        address: "1234 Construction Way, Suite 500\nDenver, CO 80202",
        hours: "Mon - Fri: 7:00 AM - 6:00 PM\nSat: 8:00 AM - 2:00 PM",
    },

    // --- SOCIAL MEDIA LINKS ---
    socials: {
        facebook: "#",
        instagram: "#",
        linkedin: "#",
        twitter: "#",
    },

    // --- COLOR SCHEME (edit these to change site colors) ---
    colors: {
        primary: "#fbbf24",
        primaryDark: "#d97706",
        primaryLight: "#fcd34d",
        darkBg: "#0f172a",
        darkBgSecondary: "#1e293b",
        darkBgTertiary: "#334155",
        textPrimary: "#ffffff",
        textSecondary: "#94a3b8",
        textMuted: "#64748b",
    },

    // --- HERO SECTION ---
    hero: {
        badge: "Trusted Since 2009",
        title: "Building Excellence That",
        titleAccent: "Lasts Generations",
        subtitle: "We craft exceptional spaces that stand the test of time. From luxury homes to commercial landmarks, every project reflects our unwavering commitment to quality and innovation.",
        ctaPrimary: "Get Free Quote",
        ctaSecondary: "Call Now",
        image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg",
    },

    // --- TRUST STATS ---
    stats: [
        { number: 250, label: "Projects Completed" },
        { number: 15, label: "Years Experience" },
        { number: 100, label: "Happy Clients" },
    ],

    // --- SERVICES ---
    services: [
        {
            icon: "🏗️",
            title: "Commercial Construction",
            description: "State-of-the-art office spaces, retail complexes, and industrial facilities built to exceed industry standards."
        },
        {
            icon: "🏠",
            title: "Residential Building",
            description: "Luxury homes and communities crafted with meticulous attention to detail and superior materials."
        },
        {
            icon: "🔨",
            title: "Renovation & Remodeling",
            description: "Transform existing spaces into modern masterpieces with our comprehensive renovation services."
        },
        {
            icon: "📐",
            title: "Project Management",
            description: "End-to-end project oversight ensuring timelines, budgets, and quality benchmarks are always met."
        },
    ],

    // --- PROJECTS (set featured: true for the large showcase card) ---
    projects: [
        {
            image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1280",
            category: "Commercial",
            title: "Meridian Office Tower",
            location: "Downtown Financial District",
            featured: true
        },
        {
            image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1280",
            category: "Residential",
            title: "Coastal Villa Estate",
            location: "Oceanfront Community",
            featured: false
        },
        {
            image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1280",
            category: "Industrial",
            title: "Northgate Warehouse Hub",
            location: "Industrial Park Zone",
            featured: false
        },
    ],

    // --- ABOUT SECTION ---
    about: {
        image: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg",
        badgeNumber: "15+",
        badgeText: "Years of Excellence",
        title: "Building Trust,",
        titleAccent: "One Project at a Time",
        paragraphs: [
            "Since 2009, Apex Construction has been at the forefront of delivering exceptional construction services across the region. Our philosophy is simple: treat every project as if it were our own home.",
            "We combine cutting-edge construction methods with time-tested craftsmanship to create structures that not only meet but exceed expectations. Our team of architects, engineers, and craftspeople work in harmony to bring your vision to life."
        ],
        trustBadges: ["Licensed & Insured", "Award Winning", "Eco-Friendly"],
        ctaText: "Learn More About Us",
    },

    // --- WHY CHOOSE US ---
    whyUs: [
        {
            icon: "🎯",
            title: "Precision Craftsmanship",
            description: "Every detail is executed with exacting standards using premium materials and proven techniques."
        },
        {
            icon: "⏱️",
            title: "On-Time Delivery",
            description: "We respect your time with efficient project management and realistic timelines we actually meet."
        },
        {
            icon: "💰",
            title: "Transparent Pricing",
            description: "No hidden costs or surprises. Detailed quotes and clear communication throughout your project."
        },
        {
            icon: "🛡️",
            title: "Warranty Protected",
            description: "All work backed by comprehensive warranty coverage for your peace of mind."
        },
    ],

    // --- TESTIMONIALS ---
    testimonials: [
        {
            stars: 5,
            text: "Apex Construction transformed our vision into reality. Their attention to detail and professionalism exceeded every expectation. Our new headquarters is now the pride of our company.",
            name: "Robert Chen",
            company: "CEO, TechCorp Industries",
            avatar: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg"
        },
        {
            stars: 5,
            text: "From our first meeting to the final walkthrough, the Apex team was exceptional. They stayed on budget and finished two weeks ahead of schedule. I couldn't recommend them more highly.",
            name: "Sarah Mitchell",
            company: "Director, Mitchell Hotels",
            avatar: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg"
        },
        {
            stars: 5,
            text: "We've worked with many contractors over the years, but Apex is in a league of their own. Their craftsmanship is unmatched and they truly care about client satisfaction.",
            name: "Marcus Thompson",
            company: "Partner, Thompson Real Estate",
            avatar: "https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg"
        },
    ],

    // --- CTA SECTION ---
    cta: {
        title: "Ready to",
        titleAccent: "Build Your Vision",
        text: "Let's discuss your next construction project. Free consultations and detailed estimates available.",
        buttonText: "Start Your Project Today",
    },

    // --- CONTACT SECTION ---
    contactInfo: {
        title: "Let's Build Something",
        titleAccent: "Together",
        description: "Whether you're planning a commercial development, residential project, or renovation, we're here to help bring your vision to life.",
    },
    contactForm: {
        buttonText: "Send Message",
    },

    // --- FOOTER ---
    footer: {
        description: "Building excellence that lasts generations. Your trusted partner for commercial and residential construction since 2009.",
        copyright: "© 2024 Apex Construction. All rights reserved.",
        tagline: "Designed with ❤️ for exceptional buildings",
    },

    // --- MAP ---
    // Add your Google Maps embed URL here, or leave empty for placeholder
    // Example: "https://www.google.com/maps/embed?pb=..."
    mapUrl: "",

};
