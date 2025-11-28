"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import ParticleBackground from "./components/ParticleBackground";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "pricing", "portfolio", "about", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const services = [
    { image: "/service/web.jpg", title: "Web Development", description: "Modern, responsive websites with cutting-edge technologies like React, Next.js, and Node.js.", color1: "#3b82f6", color2: "#06b6d4" },
    { image: "/service/mobile.jpg", title: "Mobile Apps", description: "Native and cross-platform mobile applications for iOS and Android with seamless UX.", color1: "#9333ea", color2: "#ec4899" },
    { image: "/service/bot.jpg", title: "AI & Chatbots", description: "Intelligent automation solutions powered by machine learning and natural language processing.", color1: "#f97316", color2: "#eab308" },
    { image: "/service/custom.jpg", title: "Custom Software", description: "Tailored enterprise solutions designed to scale with your business needs.", color1: "#22c55e", color2: "#10b981" },
    { image: "/service/e commerce.jpg", title: "E-Commerce Solutions", description: "Complete online stores with payment integration, inventory management, and analytics.", color1: "#ec4899", color2: "#f43f5e" },
    { image: "/service/api.jpg", title: "API Development", description: "Robust RESTful and GraphQL APIs for seamless integration between systems.", color1: "#06b6d4", color2: "#0ea5e9" },
    { image: "/service/saas.jpg", title: "SaaS Development", description: "Scalable software-as-a-service platforms with subscription management and multi-tenancy.", color1: "#8b5cf6", color2: "#a855f7" },
    { image: "/service/ui ux.png", title: "UI/UX Design", description: "Beautiful, intuitive interfaces designed for optimal user experience and engagement.", color1: "#f59e0b", color2: "#fbbf24" },
    { image: "/service/automation.png", title: "Automation Scripts", description: "Custom automation tools and scripts to streamline workflows and boost productivity.", color1: "#10b981", color2: "#34d399" },
    { image: "/service/wordpress.png", title: "WordPress & CMS", description: "Custom WordPress themes, plugins, and content management solutions.", color1: "#3b82f6", color2: "#6366f1" },
    { image: "/service/database.png", title: "Database Design", description: "Efficient database architecture with MySQL, PostgreSQL, MongoDB, and Firebase.", color1: "#ef4444", color2: "#f97316" },
    { image: "/service/ai.png", title: "AI Integration", description: "Integrate ChatGPT, Claude, and other AI models into your existing applications.", color1: "#a855f7", color2: "#ec4899" }
  ];

  const projects = [
    { image: "/portfolio/fin tech.jpg", title: "CryptoHoru", category: "Crypto Platform", description: "Ultimate platform for crypto airdrops, AMA sessions, giveaways, P2E games & news", color1: "#f59e0b", color2: "#f97316", link: "https://cryptohoru.com" },
    { image: "/portfolio/healthcare.jpg", title: "HealthCare App", category: "Mobile Application", description: "Telehealth platform connecting patients with healthcare providers", color1: "#f43f5e", color2: "#d946ef" },
    { image: "/portfolio/ecommerce.jpg", title: "E-Commerce Suite", category: "Full Stack", description: "Complete e-commerce solution with inventory management and analytics", color1: "#f59e0b", color2: "#ef4444" }
  ];

  const stats = [
    { number: "150+", label: "Projects Delivered" },
    { number: "50+", label: "Happy Clients" },
    { number: "99%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Available" }
  ];

  const socials = [
    { name: "Twitter", icon: "M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-2.719 0-4.92 2.203-4.92 4.917 0 .39.045.765.127 1.124C7.691 8.094 4.066 6.13 1.64 3.161c-.427.722-.666 1.561-.666 2.475 0 1.71.87 3.213 2.188 4.096-.807-.026-1.566-.248-2.228-.616v.061c0 2.385 1.693 4.374 3.946 4.827-.413.111-.849.171-1.296.171-.314 0-.615-.03-.916-.086.631 1.953 2.445 3.377 4.604 3.417-1.68 1.319-3.809 2.105-6.102 2.105-.39 0-.779-.023-1.17-.067 2.189 1.394 4.768 2.209 7.557 2.209 9.054 0 13.999-7.496 13.999-13.986 0-.209 0-.42-.015-.63.961-.689 1.8-1.56 2.46-2.548l-.047-.02z" },
    { name: "LinkedIn", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
    { name: "GitHub", icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" }
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#0a0a0f", color: "white", overflowX: "hidden" }}>
      <ParticleBackground />
      
      {/* Gradient orbs */}
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
        <div style={{ position: "absolute", top: "25%", left: "-128px", width: "384px", height: "384px", backgroundColor: "rgba(147, 51, 234, 0.3)", borderRadius: "50%", filter: "blur(128px)" }} />
        <div style={{ position: "absolute", bottom: "25%", right: "-128px", width: "384px", height: "384px", backgroundColor: "rgba(59, 130, 246, 0.3)", borderRadius: "50%", filter: "blur(128px)" }} />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        style={{ position: "fixed", top: 0, left: 0, right: 0, width: "100%", zIndex: 50, backdropFilter: "blur(24px)", backgroundColor: "rgba(0,0,0,0.2)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", height: "70px" }}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <span style={{ fontSize: "1.5rem", fontWeight: "bold", background: "linear-gradient(to right, #a855f7, #ec4899, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                SoftSace
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="desktop-nav" style={{ display: "flex", flexDirection: "row", alignItems: "center", gap: "8px" }}>
              {["Home", "Services", "Pricing", "Portfolio", "About", "Contact"].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  whileHover={{ scale: 1.05 }}
                  style={{ padding: "8px 16px", borderRadius: "9999px", fontSize: "14px", fontWeight: 500, backgroundColor: activeSection === item.toLowerCase() ? "rgba(255,255,255,0.1)" : "transparent", color: activeSection === item.toLowerCase() ? "white" : "#9ca3af", textDecoration: "none", transition: "all 0.3s" }}
                >
                  {item}
                </motion.a>
              ))}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ marginLeft: "16px", padding: "10px 24px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "9999px", fontSize: "14px", fontWeight: 600, color: "white", textDecoration: "none" }}
              >
                Get Started
              </motion.a>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              className="mobile-menu-btn"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: "8px", zIndex: 60 }}
              aria-label="Toggle menu"
            >
              <div style={{ width: "24px", height: "20px", position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <span style={{ display: "block", width: "100%", height: "2px", backgroundColor: "white", borderRadius: "2px", transition: "all 0.3s", transform: isMenuOpen ? "rotate(45deg) translateY(9px)" : "none" }} />
                <span style={{ display: "block", width: "100%", height: "2px", backgroundColor: "white", borderRadius: "2px", transition: "all 0.3s", opacity: isMenuOpen ? 0 : 1 }} />
                <span style={{ display: "block", width: "100%", height: "2px", backgroundColor: "white", borderRadius: "2px", transition: "all 0.3s", transform: isMenuOpen ? "rotate(-45deg) translateY(-9px)" : "none" }} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <motion.div
          className="mobile-menu"
          initial={false}
          animate={{ height: isMenuOpen ? "auto" : 0, opacity: isMenuOpen ? 1 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          style={{ display: "none", overflow: "hidden", backgroundColor: "rgba(10, 10, 15, 0.98)", borderTop: "1px solid rgba(255,255,255,0.1)" }}
        >
          <div style={{ padding: "16px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {["Home", "Services", "Pricing", "Portfolio", "About", "Contact"].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsMenuOpen(false)}
                whileTap={{ scale: 0.98 }}
                style={{ padding: "14px 20px", borderRadius: "12px", fontSize: "16px", fontWeight: 500, backgroundColor: activeSection === item.toLowerCase() ? "rgba(147, 51, 234, 0.2)" : "rgba(255,255,255,0.05)", color: activeSection === item.toLowerCase() ? "white" : "#d1d5db", textDecoration: "none", transition: "all 0.3s", display: "block", textAlign: "center" }}
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              whileTap={{ scale: 0.98 }}
              style={{ marginTop: "8px", padding: "14px 24px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "12px", fontSize: "16px", fontWeight: 600, color: "white", textDecoration: "none", display: "block", textAlign: "center" }}
            >
              Get Started
            </motion.a>
          </div>
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", paddingTop: "80px" }}>
        <div style={{ width: "100%", maxWidth: "1280px", margin: "0 auto", padding: "80px 24px", position: "relative", zIndex: 10 }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", maxWidth: "896px", margin: "0 auto" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              style={{ display: "inline-flex", flexDirection: "row", alignItems: "center", padding: "8px 16px", borderRadius: "9999px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", marginBottom: "32px" }}
            >
              <span style={{ width: "8px", height: "8px", backgroundColor: "#4ade80", borderRadius: "50%", marginRight: "8px" }} />
              <span style={{ fontSize: "14px", color: "#d1d5db" }}>Available for new projects</span>
            </motion.div>

            <h1 style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", fontWeight: "bold", marginBottom: "24px", lineHeight: 1.1, textAlign: "center" }}>
              <span style={{ display: "block", marginBottom: "8px" }}>We Build</span>
              <span style={{ display: "block", background: "linear-gradient(to right, #a855f7, #ec4899, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Digital Excellence
              </span>
            </h1>

            <p style={{ fontSize: "clamp(1rem, 2.5vw, 1.25rem)", color: "#9ca3af", maxWidth: "672px", margin: "0 auto 40px", lineHeight: 1.7, textAlign: "center" }}>
              Transform your vision into powerful software solutions. We craft exceptional digital experiences that drive growth and innovation for forward-thinking businesses.
            </p>

            <div style={{ display: "flex", flexDirection: "row", gap: "16px", justifyContent: "center", alignItems: "center", flexWrap: "wrap" }}>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ padding: "16px 32px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "9999px", fontSize: "1rem", fontWeight: 600, color: "white", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "8px" }}
              >
                Start Your Project
                <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
              <motion.a
                href="#portfolio"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{ padding: "16px 32px", borderRadius: "9999px", fontSize: "1rem", fontWeight: 600, border: "1px solid rgba(255,255,255,0.2)", color: "white", textDecoration: "none" }}
              >
                View Our Work
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" style={{ padding: "128px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginBottom: "60px" }}
          >
            <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>What We Do</span>
            <h2 style={{ fontSize: "clamp(1.875rem, 5vw, 3rem)", fontWeight: "bold", marginBottom: "24px", textAlign: "center" }}>
              Services That <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Drive Results</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "clamp(1rem, 2vw, 1.125rem)", maxWidth: "672px", textAlign: "center" }}>
              We combine technical expertise with creative innovation to deliver solutions that exceed expectations.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "48px" }}>
            {services.slice(0, 6).map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                style={{ borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", overflow: "hidden" }}
              >
                <div style={{ width: "100%", height: "160px", position: "relative", overflow: "hidden" }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.3) 50%, transparent 100%)` }} />
                  <div style={{ position: "absolute", bottom: "16px", left: "16px", right: "16px" }}>
                    <h3 style={{ fontSize: "1.125rem", fontWeight: 600, marginBottom: "4px", textAlign: "left", color: "white" }}>{service.title}</h3>
                  </div>
                </div>
                <div style={{ padding: "16px 20px 20px" }}>
                  <p style={{ color: "#9ca3af", fontSize: "0.875rem", lineHeight: 1.6, textAlign: "center" }}>{service.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Services Button */}
          <div style={{ textAlign: "center" }}>
            <motion.a
              href="/services"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ 
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "16px 40px", 
                background: "transparent", 
                border: "2px solid #a855f7",
                borderRadius: "9999px", 
                fontSize: "16px", 
                fontWeight: 600, 
                color: "white", 
                textDecoration: "none"
              }}
            >
              View All Services
              <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" style={{ padding: "128px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginBottom: "60px" }}
          >
            <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>Pricing</span>
            <h2 style={{ fontSize: "clamp(1.875rem, 5vw, 3rem)", fontWeight: "bold", marginBottom: "24px", textAlign: "center" }}>
              Affordable <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pricing</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "clamp(1rem, 2vw, 1.125rem)", maxWidth: "672px", textAlign: "center", marginBottom: "40px" }}>
              Quality software solutions at unbeatable prices. All plans include 1 year of free support.
            </p>
          </motion.div>

          {/* Featured Pricing Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "48px" }}>
            {[
              { name: "Landing Page", price: "$10", description: "Perfect for startups", image: "/service/web.jpg", features: ["Single Page", "Responsive", "SEO Ready", "1 Year Support"] },
              { name: "AI Chatbot", price: "$10", description: "24/7 automation", image: "/service/bot.jpg", features: ["Custom Training", "Multi-platform", "Analytics", "1 Year Support"], popular: true },
              { name: "E-Commerce", price: "$50", description: "Complete store", image: "/service/e commerce.jpg", features: ["Product Catalog", "Payments", "Orders", "1 Year Support"] },
              { name: "Mobile App", price: "$99", description: "iOS & Android", image: "/service/mobile.jpg", features: ["Cross-platform", "Custom UI", "Push Notifs", "1 Year Support"] }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                style={{ 
                  borderRadius: "20px", 
                  overflow: "hidden",
                  backgroundColor: "rgba(255,255,255,0.03)", 
                  border: plan.popular ? "2px solid #a855f7" : "1px solid rgba(255,255,255,0.1)", 
                  position: "relative"
                }}
              >
                {plan.popular && (
                  <div style={{ position: "absolute", top: "16px", right: "16px", padding: "6px 14px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "9999px", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", zIndex: 10 }}>
                    Popular
                  </div>
                )}
                <div style={{ height: "120px", position: "relative", overflow: "hidden" }}>
                  <Image src={plan.image} alt={plan.name} fill style={{ objectFit: "cover" }} />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(10,10,15,0.9))" }} />
                </div>
                <div style={{ padding: "24px", textAlign: "center" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "4px" }}>{plan.name}</h3>
                  <p style={{ color: "#9ca3af", fontSize: "0.875rem", marginBottom: "16px" }}>{plan.description}</p>
                  <div style={{ fontSize: "2.5rem", fontWeight: 800, background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "16px" }}>
                    {plan.price}
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "20px" }}>
                    {plan.features.map((f, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "#d1d5db" }}>
                        <svg style={{ width: "14px", height: "14px", color: "#4ade80", flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {f}
                      </div>
                    ))}
                  </div>
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ 
                      display: "block",
                      width: "100%", 
                      padding: "12px", 
                      background: plan.popular ? "linear-gradient(to right, #9333ea, #3b82f6)" : "rgba(255,255,255,0.1)", 
                      borderRadius: "12px", 
                      fontSize: "14px", 
                      fontWeight: 600, 
                      color: "white", 
                      textDecoration: "none",
                      textAlign: "center"
                    }}
                  >
                    Order Now
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Pricing Button */}
          <div style={{ textAlign: "center" }}>
            <motion.a
              href="/pricing"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ 
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "16px 40px", 
                background: "transparent", 
                border: "2px solid #a855f7",
                borderRadius: "9999px", 
                fontSize: "16px", 
                fontWeight: 600, 
                color: "white", 
                textDecoration: "none"
              }}
            >
              View All Services & Pricing
              <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" style={{ padding: "128px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginBottom: "80px" }}
          >
            <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>Our Work</span>
            <h2 style={{ fontSize: "clamp(1.875rem, 5vw, 3rem)", fontWeight: "bold", marginBottom: "24px", textAlign: "center" }}>
              Featured <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Projects</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "clamp(1rem, 2vw, 1.125rem)", maxWidth: "672px", textAlign: "center" }}>
              Explore our latest work and see how we help businesses achieve their digital goals.
            </p>
          </motion.div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" }}>
            {projects.map((project, index) => (
              <motion.a 
                key={index} 
                href={project.link || "#portfolio"} 
                target={project.link ? "_blank" : "_self"}
                rel={project.link ? "noopener noreferrer" : ""}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }} 
                style={{ borderRadius: "16px", overflow: "hidden", cursor: "pointer", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none", display: "block" }}
              >
                <div style={{ height: "250px", position: "relative", overflow: "hidden" }}>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                    className="portfolio-img"
                  />
                  <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, rgba(10,10,15,0.95) 0%, rgba(10,10,15,0.3) 50%, transparent 100%)` }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px", textAlign: "center" }}>
                    <span style={{ fontSize: "12px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: project.color1, marginBottom: "8px", display: "block" }}>{project.category}</span>
                    <h3 style={{ fontSize: "1.25rem", fontWeight: "bold", marginBottom: "8px", textAlign: "center", color: "white" }}>{project.title}</h3>
                    <p style={{ color: "rgba(255,255,255,0.8)", fontSize: "0.875rem", textAlign: "center" }}>{project.description}</p>
                    {project.link && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", marginTop: "12px", color: project.color1, fontSize: "0.875rem", fontWeight: 500 }}>
                        Visit Site
                        <svg style={{ width: "14px", height: "14px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </span>
                    )}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: "80px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "24px" }}>
            {stats.map((stat, index) => (
              <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }} style={{ textAlign: "center", padding: "24px", borderRadius: "16px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                <div style={{ fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: "bold", background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: "8px", textAlign: "center" }}>{stat.number}</div>
                <div style={{ color: "#9ca3af", fontSize: "0.875rem", textAlign: "center" }}>{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" style={{ padding: "128px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "64px", alignItems: "center" }}>
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ textAlign: "center" }}>
              <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px", display: "block" }}>About Us</span>
              <h2 style={{ fontSize: "clamp(1.875rem, 5vw, 3rem)", fontWeight: "bold", marginBottom: "24px", lineHeight: 1.2 }}>
                Crafting Digital <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Solutions</span> Since Day One
              </h2>
              <p style={{ color: "#9ca3af", fontSize: "1.125rem", marginBottom: "24px", lineHeight: 1.7, textAlign: "center" }}>
                SoftSace is a passionate team of developers, designers, and innovators dedicated to transforming businesses through technology.
              </p>
              <p style={{ color: "#9ca3af", fontSize: "1.125rem", marginBottom: "32px", lineHeight: 1.7, textAlign: "center" }}>
                From startups to enterprises, we partner with visionary companies to build products that make a difference.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
                {["React", "Next.js", "Node.js", "Python", "AWS", "AI/ML"].map((tech) => (
                  <span key={tech} style={{ padding: "8px 16px", borderRadius: "9999px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", fontSize: "0.875rem", color: "#d1d5db" }}>{tech}</span>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ position: "relative" }}>
              <div style={{ aspectRatio: "1", borderRadius: "24px", background: "linear-gradient(to bottom right, rgba(147, 51, 234, 0.2), rgba(59, 130, 246, 0.2))", border: "1px solid rgba(255,255,255,0.1)", padding: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontSize: "5rem", marginBottom: "24px" }}></div>
                  <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "8px", textAlign: "center" }}>Innovation First</h3>
                  <p style={{ color: "#9ca3af", textAlign: "center" }}>Pushing boundaries with every project</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ padding: "128px 0", position: "relative" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", marginBottom: "64px" }}>
            <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "12px" }}>Get In Touch</span>
            <h2 style={{ fontSize: "clamp(1.875rem, 5vw, 3rem)", fontWeight: "bold", marginBottom: "24px", textAlign: "center" }}>
              Let&apos;s Build Something <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Amazing</span>
            </h2>
            <p style={{ color: "#9ca3af", fontSize: "clamp(1rem, 2vw, 1.125rem)", maxWidth: "672px", textAlign: "center" }}>Ready to start your next project? We&apos;d love to hear from you.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }} style={{ maxWidth: "672px", margin: "0 auto" }}>
            <form style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                <input type="text" placeholder="Your Name" style={{ width: "100%", padding: "16px 24px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", fontSize: "1rem", outline: "none" }} />
                <input type="email" placeholder="Your Email" style={{ width: "100%", padding: "16px 24px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", fontSize: "1rem", outline: "none" }} />
              </div>
              <input type="text" placeholder="Subject" style={{ width: "100%", padding: "16px 24px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", fontSize: "1rem", outline: "none" }} />
              <textarea rows={5} placeholder="Tell us about your project..." style={{ width: "100%", padding: "16px 24px", borderRadius: "12px", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "white", fontSize: "1rem", outline: "none", resize: "none" }} />
              <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ width: "100%", padding: "16px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "12px", fontSize: "1.125rem", fontWeight: 600, color: "white", border: "none", cursor: "pointer" }}>
                Send Message
              </motion.button>
            </form>

            <div style={{ marginTop: "48px", display: "flex", flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: "32px" }}>
              <a href="mailto:info@softsace.com" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#9ca3af", textDecoration: "none" }}>
                <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                info@softsace.com
              </a>
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#9ca3af", textDecoration: "none" }}>
                <svg style={{ width: "20px", height: "20px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Colombo, Sri Lanka
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "48px 0", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "48px", marginBottom: "48px" }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: "1.5rem", fontWeight: "bold", background: "linear-gradient(to right, #a855f7, #ec4899, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", display: "block", marginBottom: "16px" }}>SoftSace</span>
              <p style={{ color: "#9ca3af", fontSize: "0.875rem", lineHeight: 1.6, maxWidth: "280px", margin: "0 auto" }}>Building exceptional digital experiences for forward-thinking businesses.</p>
              <div style={{ display: "flex", gap: "16px", marginTop: "24px", justifyContent: "center" }}>
                {socials.map((social) => (
                  <motion.a key={social.name} href="#" whileHover={{ scale: 1.1, y: -2 }} style={{ width: "40px", height: "40px", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", textDecoration: "none" }}>
                    <svg style={{ width: "20px", height: "20px" }} fill="currentColor" viewBox="0 0 24 24"><path d={social.icon} /></svg>
                  </motion.a>
                ))}
              </div>
            </div>

            <div style={{ textAlign: "center" }}>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: "16px" }}>Services</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["Web Development", "Mobile Apps", "AI & Chatbots", "Custom Software"].map((item) => (
                  <li key={item} style={{ marginBottom: "12px" }}><a href="#services" style={{ color: "#9ca3af", textDecoration: "none", fontSize: "0.875rem" }}>{item}</a></li>
                ))}
              </ul>
            </div>

            <div style={{ textAlign: "center" }}>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: "16px" }}>Company</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {["About Us", "Portfolio", "Careers", "Blog"].map((item) => (
                  <li key={item} style={{ marginBottom: "12px" }}><a href="#" style={{ color: "#9ca3af", textDecoration: "none", fontSize: "0.875rem" }}>{item}</a></li>
                ))}
              </ul>
            </div>

            <div style={{ textAlign: "center" }}>
              <h4 style={{ color: "white", fontWeight: 600, marginBottom: "16px" }}>Contact</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, color: "#9ca3af", fontSize: "0.875rem" }}>
                <li style={{ marginBottom: "12px" }}>info@softsace.com</li>
                <li>Colombo, Sri Lanka</li>
              </ul>
            </div>
          </div>

          <div style={{ paddingTop: "32px", borderTop: "1px solid rgba(255,255,255,0.1)", textAlign: "center", color: "#6b7280", fontSize: "0.875rem" }}>
            <p> 2025 SoftSace. All rights reserved. Crafted with </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
