import React from "react";
import AdminPanel from "../components/AdminPanel";
import { motion } from "framer-motion";

export default function Admin() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="d-flex justify-content-center">
        <AdminPanel />
      </div>
    </motion.div>
  );
}
