import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="hero-section"
    >
      <div className="hero-container d-flex align-items-center justify-content-between">

        {/* LEFT SIDE — TEXT */}
        <div className="hero-left">
          <h1 className="hero-title animate-title hero-heading-fix" style={{ color: '#ffffff' }}>
            Discover Your <br />
            <span className="highlight">Perfect Career</span> 🎓
          </h1>

          <p className="hero-subtitle hero-heading-fix" style={{ color: '#ffffff' }}>
            Uncover your unique strengths, explore exciting opportunities, and get personalized 
            guidance to build the career of your dreams.
          </p>

          <div className="hero-buttons" style={{ gap: '1rem', display: 'flex' }}>
            <Button as={Link} to="/assessments" className="home-btn" size="lg">
              Start Assessment
            </Button>

            <Button variant="outline-light" as={Link} to="/careers" size="lg" className="btn-outline">
              Browse Careers
            </Button>
          </div>
        </div>

        {/* RIGHT SIDE — LOGO IMAGE */}
        <div className="hero-right">
          <img src="/logo.svg" alt="Career Logo" className="hero-logo" />
        </div>

        {/* Background Layer */}
        <div className="hero-bg-layer"></div>
      </div>
    </motion.div>
  );
}
