"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function PricingPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Services" },
    { id: "web", name: "Web Development" },
    { id: "mobile", name: "Mobile Apps" },
    { id: "ai", name: "AI & Automation" },
    { id: "design", name: "Design" },
    { id: "backend", name: "Backend" }
  ];

  const services = [
    {
      id: 1,
      category: "web",
      image: "/service/web.jpg",
      title: "Landing Page",
      description: "Single page website with modern design, perfect for startups and personal brands.",
      price: 10,
      originalPrice: 50,
      features: ["Responsive Design", "Contact Form", "SEO Optimized", "Fast Loading", "Social Links", "1 Year Support"],
      deliveryTime: "2-3 days",
      popular: true
    },
    {
      id: 2,
      category: "web",
      image: "/service/web.jpg",
      title: "Business Website",
      description: "Professional multi-page website for established businesses.",
      price: 25,
      originalPrice: 150,
      features: ["Up to 5 Pages", "Mobile Friendly", "Contact Form", "Google Maps", "Social Integration", "1 Year Support"],
      deliveryTime: "5-7 days",
      popular: false
    },
    {
      id: 3,
      category: "web",
      image: "/service/e commerce.jpg",
      title: "E-Commerce Store",
      description: "Complete online store with payment integration and inventory management.",
      price: 50,
      originalPrice: 300,
      features: ["Product Catalog", "Shopping Cart", "Payment Gateway", "Order Management", "Customer Accounts", "1 Year Support"],
      deliveryTime: "7-10 days",
      popular: true
    },
    {
      id: 4,
      category: "web",
      image: "/service/wordpress.png",
      title: "WordPress Website",
      description: "Custom WordPress theme with easy content management.",
      price: 20,
      originalPrice: 100,
      features: ["Custom Theme", "Admin Panel", "Blog Setup", "Plugin Setup", "SEO Ready", "1 Year Support"],
      deliveryTime: "3-5 days",
      popular: false
    },
    {
      id: 5,
      category: "web",
      image: "/service/saas.jpg",
      title: "SaaS Platform",
      description: "Scalable software-as-a-service with subscription management.",
      price: 150,
      originalPrice: 800,
      features: ["User Dashboard", "Subscription Billing", "Multi-tenancy", "API Access", "Analytics", "1 Year Support"],
      deliveryTime: "14-21 days",
      popular: false
    },
    {
      id: 6,
      category: "web",
      image: "/service/web.jpg",
      title: "Web Application",
      description: "Custom web application with database and user authentication.",
      price: 75,
      originalPrice: 400,
      features: ["Custom Features", "Database", "User Auth", "Admin Panel", "API Integration", "1 Year Support"],
      deliveryTime: "10-14 days",
      popular: false
    },
    {
      id: 7,
      category: "mobile",
      image: "/service/mobile.jpg",
      title: "Mobile App",
      description: "Cross-platform mobile app for iOS and Android.",
      price: 99,
      originalPrice: 500,
      features: ["iOS & Android", "Custom UI/UX", "Push Notifications", "API Integration", "App Store Upload", "1 Year Support"],
      deliveryTime: "14-21 days",
      popular: true
    },
    {
      id: 8,
      category: "mobile",
      image: "/service/mobile.jpg",
      title: "App UI Design",
      description: "Beautiful mobile app UI/UX design with prototype.",
      price: 30,
      originalPrice: 150,
      features: ["UI Design", "UX Research", "Prototype", "Design System", "Handoff Files", "Revisions"],
      deliveryTime: "5-7 days",
      popular: false
    },
    {
      id: 9,
      category: "ai",
      image: "/service/bot.jpg",
      title: "AI Chatbot",
      description: "Custom trained chatbot for customer support automation.",
      price: 10,
      originalPrice: 80,
      features: ["Custom Training", "24/7 Support", "Multi-platform", "Analytics", "Easy Integration", "1 Year Support"],
      deliveryTime: "3-5 days",
      popular: true
    },
    {
      id: 10,
      category: "ai",
      image: "/service/ai.png",
      title: "AI Integration",
      description: "Integrate ChatGPT, Claude, or other AI models into your app.",
      price: 40,
      originalPrice: 200,
      features: ["API Setup", "Custom Prompts", "Fine-tuning", "Rate Limiting", "Error Handling", "1 Year Support"],
      deliveryTime: "5-7 days",
      popular: false
    },
    {
      id: 11,
      category: "ai",
      image: "/service/automation.png",
      title: "Automation Scripts",
      description: "Custom automation tools to streamline your workflows.",
      price: 15,
      originalPrice: 75,
      features: ["Custom Scripts", "Task Automation", "Data Processing", "Scheduling", "Error Logs", "1 Year Support"],
      deliveryTime: "2-4 days",
      popular: false
    },
    {
      id: 12,
      category: "design",
      image: "/service/ui ux.png",
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces for web and mobile.",
      price: 25,
      originalPrice: 120,
      features: ["User Research", "Wireframes", "UI Design", "Prototyping", "Design System", "Revisions"],
      deliveryTime: "5-7 days",
      popular: false
    },
    {
      id: 13,
      category: "design",
      image: "/service/ui ux.png",
      title: "Logo & Branding",
      description: "Professional logo design and brand identity package.",
      price: 15,
      originalPrice: 80,
      features: ["Logo Design", "Color Palette", "Typography", "Brand Guide", "Social Kit", "Source Files"],
      deliveryTime: "3-5 days",
      popular: false
    },
    {
      id: 14,
      category: "backend",
      image: "/service/api.jpg",
      title: "API Development",
      description: "Robust RESTful or GraphQL APIs for your applications.",
      price: 35,
      originalPrice: 180,
      features: ["REST/GraphQL", "Documentation", "Authentication", "Rate Limiting", "Testing", "1 Year Support"],
      deliveryTime: "5-7 days",
      popular: false
    },
    {
      id: 15,
      category: "backend",
      image: "/service/database.png",
      title: "Database Design",
      description: "Efficient database architecture for your applications.",
      price: 25,
      originalPrice: 120,
      features: ["Schema Design", "Optimization", "Migration", "Backup Setup", "Security", "1 Year Support"],
      deliveryTime: "3-5 days",
      popular: false
    },
    {
      id: 16,
      category: "backend",
      image: "/service/custom.jpg",
      title: "Custom Software",
      description: "Tailored enterprise solutions for your business needs.",
      price: 100,
      originalPrice: 600,
      features: ["Custom Features", "Scalable", "Secure", "Integration", "Training", "1 Year Support"],
      deliveryTime: "14-30 days",
      popular: false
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
              <Link href="/#services" style={{ color: "#9ca3af", textDecoration: "none", fontSize: "14px" }}>Services</Link>
              <Link href="/pricing" style={{ color: "white", textDecoration: "none", fontSize: "14px", fontWeight: 500 }}>Pricing</Link>
              <Link href="/#contact" style={{ padding: "8px 20px", background: "linear-gradient(to right, #9333ea, #3b82f6)", borderRadius: "9999px", fontSize: "14px", fontWeight: 600, color: "white", textDecoration: "none" }}>
                Contact
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ paddingTop: "140px", paddingBottom: "60px", textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "800px", margin: "0 auto", padding: "0 24px" }}
        >
          <span style={{ color: "#a855f7", fontSize: "14px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em" }}>Pricing</span>
          <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: "bold", marginTop: "16px", marginBottom: "24px" }}>
            Transparent <span style={{ background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Pricing</span>
          </h1>
          <p style={{ color: "#9ca3af", fontSize: "1.125rem", lineHeight: 1.7 }}>
            Quality software solutions at unbeatable prices. Each service includes 1 year of free support.
          </p>
        </motion.div>
      </section>

      {/* Category Filter */}
      <section style={{ padding: "0 24px", marginBottom: "48px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "12px" }}>
            {categories.map((cat) => (
              <motion.button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: "10px 24px",
                  borderRadius: "9999px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: 500,
                  background: activeCategory === cat.id ? "linear-gradient(to right, #9333ea, #3b82f6)" : "rgba(255,255,255,0.1)",
                  color: "white",
                  transition: "all 0.3s"
                }}
              >
                {cat.name}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: "0 24px 100px" }}>
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "24px" }}>
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                style={{
                  borderRadius: "20px",
                  overflow: "hidden",
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: service.popular ? "2px solid #a855f7" : "1px solid rgba(255,255,255,0.1)",
                  position: "relative"
                }}
              >
                {service.popular && (
                  <div style={{ 
                    position: "absolute", 
                    top: "16px", 
                    right: "16px", 
                    padding: "6px 14px", 
                    background: "linear-gradient(to right, #9333ea, #3b82f6)", 
                    borderRadius: "9999px", 
                    fontSize: "11px", 
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    zIndex: 10
                  }}>
                    Popular
                  </div>
                )}

                {/* Image */}
                <div style={{ height: "160px", position: "relative", overflow: "hidden" }}>
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(10,10,15,0.8))" }} />
                </div>

                {/* Content */}
                <div style={{ padding: "24px" }}>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: 700, marginBottom: "8px" }}>{service.title}</h3>
                  <p style={{ color: "#9ca3af", fontSize: "0.875rem", marginBottom: "20px", lineHeight: 1.6 }}>{service.description}</p>

                  {/* Price */}
                  <div style={{ display: "flex", alignItems: "baseline", gap: "12px", marginBottom: "16px" }}>
                    <span style={{ fontSize: "2.5rem", fontWeight: 800, background: "linear-gradient(to right, #a855f7, #3b82f6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                      ${service.price}
                    </span>
                    <span style={{ color: "#6b7280", textDecoration: "line-through", fontSize: "1rem" }}>
                      ${service.originalPrice}
                    </span>
                    <span style={{ color: "#4ade80", fontSize: "0.875rem", fontWeight: 600 }}>
                      {Math.round((1 - service.price / service.originalPrice) * 100)}% OFF
                    </span>
                  </div>

                  {/* Delivery Time */}
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", color: "#9ca3af", fontSize: "0.875rem" }}>
                    <svg style={{ width: "16px", height: "16px" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Delivery: {service.deliveryTime}
                  </div>

                  {/* Features */}
                  <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: "16px", marginBottom: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                      {service.features.map((feature, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.8rem", color: "#d1d5db" }}>
                          <svg style={{ width: "14px", height: "14px", color: "#4ade80", flexShrink: 0 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link
                    href="/#contact"
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "14px",
                      background: service.popular ? "linear-gradient(to right, #9333ea, #3b82f6)" : "rgba(255,255,255,0.1)",
                      border: "none",
                      borderRadius: "12px",
                      color: "white",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      textAlign: "center",
                      textDecoration: "none",
                      cursor: "pointer",
                      transition: "all 0.3s"
                    }}
                  >
                    Order Now
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: "80px 24px", background: "linear-gradient(to right, rgba(147, 51, 234, 0.1), rgba(59, 130, 246, 0.1))" }}>
        <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: "bold", marginBottom: "16px" }}>
            Need a Custom Solution?
          </h2>
          <p style={{ color: "#9ca3af", marginBottom: "32px" }}>
            Don't see what you need? Contact us for a custom quote tailored to your specific requirements.
          </p>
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
            Get Custom Quote
          </Link>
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
