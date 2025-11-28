"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Services", icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" },
    { id: "web", name: "Web Development", icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" },
    { id: "mobile", name: "Mobile Apps", icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" },
    { id: "ai", name: "AI & Automation", icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { id: "design", name: "Design", icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" },
    { id: "backend", name: "Backend & APIs", icon: "M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" }
  ];

  const services = [
    {
      id: 1,
      category: "web",
      image: "/service/web.jpg",
      icon: "M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9",
      title: "Web Development",
      shortDesc: "Modern, responsive websites",
      description: "We build stunning, high-performance websites using cutting-edge technologies like React, Next.js, Vue, and Node.js. From simple landing pages to complex web applications, we deliver solutions that engage users and drive results.",
      features: ["React & Next.js", "Responsive Design", "SEO Optimization", "Fast Loading", "CMS Integration", "Analytics Setup"],
      technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
      startingPrice: 10,
      color: "#3b82f6"
    },
    {
      id: 2,
      category: "web",
      image: "/service/e commerce.jpg",
      icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z",
      title: "E-Commerce Solutions",
      shortDesc: "Complete online stores",
      description: "Launch your online business with a fully-featured e-commerce platform. We integrate secure payment gateways, inventory management, and analytics to help you sell products online efficiently.",
      features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Order Management", "Inventory System", "Customer Accounts"],
      technologies: ["Shopify", "WooCommerce", "Stripe", "PayPal", "Next.js"],
      startingPrice: 50,
      color: "#ec4899"
    },
    {
      id: 3,
      category: "web",
      image: "/service/wordpress.png",
      icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
      title: "WordPress & CMS",
      shortDesc: "Content management solutions",
      description: "Get a powerful, easy-to-manage website with WordPress or other CMS platforms. We create custom themes, plugins, and configurations that make content management a breeze.",
      features: ["Custom Theme", "Plugin Development", "Admin Dashboard", "Blog Setup", "Multi-language", "Backup System"],
      technologies: ["WordPress", "Elementor", "PHP", "MySQL", "WooCommerce"],
      startingPrice: 20,
      color: "#3b82f6"
    },
    {
      id: 4,
      category: "web",
      image: "/service/saas.jpg",
      icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
      title: "SaaS Development",
      shortDesc: "Scalable software platforms",
      description: "Build your software-as-a-service platform with subscription management, multi-tenancy, and scalable architecture. We help you launch products that grow with your user base.",
      features: ["User Dashboard", "Subscription Billing", "Multi-tenancy", "API Access", "Analytics", "Admin Panel"],
      technologies: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "AWS"],
      startingPrice: 150,
      color: "#8b5cf6"
    },
    {
      id: 5,
      category: "mobile",
      image: "/service/mobile.jpg",
      icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z",
      title: "Mobile App Development",
      shortDesc: "iOS & Android apps",
      description: "Create stunning mobile applications for iOS and Android. We use React Native and Flutter to build cross-platform apps that feel native and perform exceptionally well.",
      features: ["iOS & Android", "Cross-platform", "Push Notifications", "Offline Mode", "App Store Upload", "In-app Purchases"],
      technologies: ["React Native", "Flutter", "Firebase", "Swift", "Kotlin"],
      startingPrice: 99,
      color: "#9333ea"
    },
    {
      id: 6,
      category: "ai",
      image: "/service/bot.jpg",
      icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z",
      title: "AI Chatbots",
      shortDesc: "24/7 intelligent automation",
      description: "Deploy intelligent chatbots that handle customer inquiries, provide support, and automate repetitive tasks. Our AI-powered bots learn and improve over time.",
      features: ["Custom Training", "Multi-platform", "24/7 Availability", "Natural Language", "Analytics", "Easy Integration"],
      technologies: ["OpenAI", "Dialogflow", "Python", "Node.js", "Telegram API"],
      startingPrice: 10,
      color: "#f97316"
    },
    {
      id: 7,
      category: "ai",
      image: "/service/ai.png",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      title: "AI Integration",
      shortDesc: "Smart AI-powered features",
      description: "Integrate powerful AI capabilities into your existing applications. We implement ChatGPT, Claude, image recognition, and other AI models to supercharge your products.",
      features: ["ChatGPT Integration", "Image Recognition", "Text Analysis", "Recommendations", "Voice AI", "Custom Models"],
      technologies: ["OpenAI API", "Claude API", "TensorFlow", "Python", "LangChain"],
      startingPrice: 40,
      color: "#a855f7"
    },
    {
      id: 8,
      category: "ai",
      image: "/service/automation.png",
      icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
      title: "Automation Scripts",
      shortDesc: "Workflow automation",
      description: "Automate repetitive tasks and streamline your workflows with custom scripts and tools. Save time and reduce errors with intelligent automation solutions.",
      features: ["Task Automation", "Data Processing", "Scheduled Jobs", "API Integration", "Error Handling", "Reporting"],
      technologies: ["Python", "Node.js", "Selenium", "Puppeteer", "Cron"],
      startingPrice: 15,
      color: "#10b981"
    },
    {
      id: 9,
      category: "design",
      image: "/service/ui ux.png",
      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01",
      title: "UI/UX Design",
      shortDesc: "Beautiful user experiences",
      description: "Create stunning, user-friendly interfaces that delight users and drive engagement. We combine aesthetics with usability to design experiences that convert.",
      features: ["User Research", "Wireframing", "Visual Design", "Prototyping", "Design System", "Usability Testing"],
      technologies: ["Figma", "Adobe XD", "Sketch", "InVision", "Framer"],
      startingPrice: 25,
      color: "#f59e0b"
    },
    {
      id: 10,
      category: "backend",
      image: "/service/api.jpg",
      icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
      title: "API Development",
      shortDesc: "Robust backend APIs",
      description: "Build powerful, scalable APIs that connect your applications and services. We create RESTful and GraphQL APIs with proper authentication, documentation, and testing.",
      features: ["REST & GraphQL", "Authentication", "Rate Limiting", "Documentation", "Testing", "Versioning"],
      technologies: ["Node.js", "Express", "GraphQL", "PostgreSQL", "Redis"],
      startingPrice: 35,
      color: "#06b6d4"
    },
    {
      id: 11,
      category: "backend",
      image: "/service/database.png",
      icon: "M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4",
      title: "Database Design",
      shortDesc: "Efficient data architecture",
      description: "Design and implement efficient database solutions that scale with your application. We optimize queries, set up backups, and ensure data security.",
      features: ["Schema Design", "Query Optimization", "Migration", "Backup Setup", "Security", "Scaling"],
      technologies: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase"],
      startingPrice: 25,
      color: "#ef4444"
    },
    {
      id: 12,
      category: "backend",
      image: "/service/custom.jpg",
      icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
      title: "Custom Software",
      shortDesc: "Tailored solutions",
      description: "Get software built specifically for your business needs. We develop custom enterprise solutions that solve your unique challenges and scale with your growth.",
      features: ["Custom Features", "Enterprise Grade", "Scalable", "Secure", "Integration", "Training"],
      technologies: ["Node.js", "Python", "Java", "Cloud", "Docker"],
      startingPrice: 100,
      color: "#22c55e"
    }
  ];

  const filteredServices = activeCategory === "all" 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0f", color: "white" }}>
      {/* Navigation */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, backdropFilter: "blur(24px)", backgroundColor: "rgba(0,0,0,0.5)", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", height: "70px" }}>
            <Link href="/" style={{ fontSize: "1.5rem", fontWeight: "bold", background: "linear-gradient(to right, #a855f7, #ec4899, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", textDecoration: "none" }}>
              SoftSace
            </Link>
            <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
              <Link href="/" style={{ color: "#9ca3af", textDecoration: "none", fontSize: "14px" }}>Home</Link>
              <Link href="/services" style={{ color: "white", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}>Services</Link>
              <Link href="/pricing" style={{ color: "#9ca3af", textDecoration: "none", fontSize: "14px" }}>Pricing</Link>
              <Link href="/#contact" style={{ padding: "8px 20px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "9999px", fontSize: "14px", fontWeight: 600, color: "white", textDecoration: "none" }}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center", position: "relative", overflow: "hidden" }}>
        {/* Background gradient */}
        <div style={{ position: "absolute", top: "0", left: "50%", transform: "translateX(-50%)", width: "800px", height: "400px", background: "radial-gradient(ellipse, rgba(147, 51, 234, 0.15) 0%, transparent 70%)", pointerEvents: "none" }} />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px", position: "relative" }}
        >
          <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Services</span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: "bold", marginTop: "16px", marginBottom: "24px" }}>
            What We <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Build</span>
          </h1>
          <p style={{ color: "#9ca3af", fontSize: "1.125rem", lineHeight: 1.7, maxWidth: "600px", margin: "0 auto" }}>
            From websites to AI-powered solutions, we deliver high-quality software that helps your business grow. Explore our full range of services below.
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section style={{ padding: "0 24px", marginBottom: "60px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "12px 24px",
                  borderRadius: "12px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 500,
                  background: activeCategory === cat.id ? "linear-gradient(to right, #9333ea, #3b82f6)" : "rgba(255,255,255,0.05)",
                  color: activeCategory === cat.id ? "white" : "#9ca3af",
                  transition: "all 0.3s"
                }}
              >
                <svg style={{ width: "18px", height: "18px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cat.icon} />
                </svg>
                {cat.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))", gap: "32px" }}>
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                style={{
                  borderRadius: "24px",
                  overflow: "hidden",
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  position: "relative"
                }}
              >
                {/* Image Header */}
                <div style={{ height: "200px", position: "relative", overflow: "hidden" }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, transparent 30%, rgba(10,10,15,0.95))` }} />
                  
                  {/* Icon Badge */}
                  <div style={{ 
                    position: "absolute", 
                    bottom: "-24px", 
                    left: "24px", 
                    width: "56px", 
                    height: "56px", 
                    borderRadius: "16px", 
                    background: `linear-gradient(135deg, ${service.color}, ${service.color}88)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: `0 8px 32px ${service.color}40`
                  }}>
                    <svg style={{ width: "28px", height: "28px", color: "white" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={service.icon} />
                    </svg>
                  </div>

                  {/* Price Badge */}
                  <div style={{ 
                    position: "absolute", 
                    top: "16px", 
                    right: "16px", 
                    padding: "8px 16px", 
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(10px)",
                    borderRadius: "9999px", 
                    fontSize: "14px", 
                    fontWeight: 700,
                    color: "white"
                  }}>
                    From ${service.startingPrice}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "40px 24px 24px" }}>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "8px" }}>{service.title}</h3>
                  <p style={{ color: service.color, fontSize: "0.875rem", fontWeight: 500, marginBottom: "16px" }}>{service.shortDesc}</p>
                  <p style={{ color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.7, marginBottom: "24px" }}>{service.description}</p>

                  {/* Features */}
                  <div style={{ marginBottom: "24px" }}>
                    <h4 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "12px" }}>What's Included</h4>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      {service.features.map((feature, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem", color: "#d1d5db" }}>
                          <svg style={{ width: "16px", height: "16px", color: "#4ade80", flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div style={{ marginBottom: "24px" }}>
                    <h4 style={{ fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#6b7280", marginBottom: "12px" }}>Technologies</h4>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {service.technologies.map((tech, i) => (
                        <span key={i} style={{ 
                          padding: "6px 12px", 
                          backgroundColor: "rgba(255,255,255,0.05)", 
                          borderRadius: "8px", 
                          fontSize: "0.75rem", 
                          color: "#9ca3af",
                          border: "1px solid rgba(255,255,255,0.1)"
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div style={{ display: "flex", gap: "12px" }}>
                    <Link
                      href="/pricing"
                      style={{
                        flex: 1,
                        padding: "14px",
                        background: `linear-gradient(135deg, ${service.color}, ${service.color}88)`,
                        border: "none",
                        borderRadius: "12px",
                        color: "white",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        textAlign: "center",
                        textDecoration: "none",
                        cursor: "pointer"
                      }}
                    >
                      View Pricing
                    </Link>
                    <Link
                      href="/#contact"
                      style={{
                        flex: 1,
                        padding: "14px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "12px",
                        color: "white",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        textAlign: "center",
                        textDecoration: "none",
                        cursor: "pointer"
                      }}
                    >
                      Get Quote
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.02)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "60px" }}
          >
            <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "16px" }}>
              How We <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Work</span>
            </h2>
            <p style={{ color: "#9ca3af", maxWidth: "600px", margin: "0 auto" }}>
              Our streamlined process ensures you get the best results with clear communication every step of the way.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "32px" }}>
            {[
              { step: "01", title: "Discovery", description: "We discuss your project requirements, goals, and vision to understand exactly what you need.", icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
              { step: "02", title: "Planning", description: "We create a detailed plan with timelines, milestones, and deliverables for your project.", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" },
              { step: "03", title: "Development", description: "Our team builds your solution with regular updates and opportunities for feedback.", icon: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
              { step: "04", title: "Delivery", description: "We launch your project, provide training, and offer ongoing support for 1 year.", icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                style={{ 
                  padding: "32px", 
                  borderRadius: "20px", 
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  textAlign: "center"
                }}
              >
                <div style={{ 
                  width: "60px", 
                  height: "60px", 
                  margin: "0 auto 20px",
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #9333ea, #3b82f6)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <svg style={{ width: "28px", height: "28px", color: "white" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={item.icon} />
                  </svg>
                </div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700, color: "#a855f7", marginBottom: "8px" }}>STEP {item.step}</div>
                <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "12px" }}>{item.title}</h3>
                <p style={{ color: "#9ca3af", fontSize: "0.9rem", lineHeight: 1.6 }}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "80px 24px" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              padding: "60px 40px",
              borderRadius: "32px",
              background: "linear-gradient(135deg, rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))",
              border: "1px solid rgba(147, 51, 234, 0.3)"
            }}
          >
            <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "16px" }}>
              Ready to Start Your Project?
            </h2>
            <p style={{ color: "#9ca3af", marginBottom: "32px", fontSize: "1.1rem" }}>
              Let's discuss your ideas and turn them into reality. Get a free consultation today.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link
                href="/#contact"
                style={{
                  display: "inline-block",
                  padding: "16px 40px",
                  background: "linear-gradient(to right, #9333ea, #3b82f6)",
                  borderRadius: "9999px",
                  color: "white",
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "none"
                }}
              >
                Get Free Quote
              </Link>
              <Link
                href="/pricing"
                style={{
                  display: "inline-block",
                  padding: "16px 40px",
                  background: "transparent",
                  border: "2px solid rgba(255,255,255,0.2)",
                  borderRadius: "9999px",
                  color: "white",
                  fontSize: "1rem",
                  fontWeight: 600,
                  textDecoration: "none"
                }}
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px 24px", borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center" }}>
        <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>
          © 2024 SoftSace. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
