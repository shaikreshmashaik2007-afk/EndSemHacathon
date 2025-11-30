import React from "react";
import UserAssessment from "../components/UserAssessment";
import { motion } from "framer-motion";

export default function Assessments() {
  const handleFormSubmit = (data) => {
    localStorage.setItem("assessmentData", JSON.stringify(data));
    alert("Assessment submitted successfully!");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      style={{ minHeight: "100vh", backgroundColor: "#f5f8ff" }}
    >
      <UserAssessment onSubmit={handleFormSubmit} />
    </motion.div>
  );
}
