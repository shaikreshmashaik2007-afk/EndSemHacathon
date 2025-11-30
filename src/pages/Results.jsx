// src/pages/Results.jsx
import React from "react";
import { motion } from "framer-motion";
import { Card } from "react-bootstrap";
import UserResults from "../components/UserResults";

export default function Results() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#E3F2FD,#C8E6C9)",
        paddingTop: "60px",
      }}
    >
      <div className="d-flex justify-content-center">
        <Card className="p-4 shadow-lg" style={{ borderRadius: 16, maxWidth: 900 }}>
          <h3 className="fw-bold text-center text-primary mb-4">
            📊 Your Assessment Analytics
          </h3>
          <UserResults />
        </Card>
      </div>
    </motion.div>
  );
}
