import React from 'react';
import { motion } from 'framer-motion';
import './PageWrapper.css';

export default function PageWrapper({ children, title, subtitle }) {
  return (
    <motion.div 
      className="page-wrapper"
      initial={{ opacity: 0, y: 8 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5 }}
    >
      <div className="glass page-content">
        {(title || subtitle) && (
          <div className="page-header">
            {title && <h2 className="page-title">{title}</h2>}
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </motion.div>
  );
}