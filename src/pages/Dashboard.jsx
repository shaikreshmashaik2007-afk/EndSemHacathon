import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {  
  const user = JSON.parse(localStorage.getItem('loggedInUser')) || {};

  const cards = [
    { title: 'Take Assessment', to: '/assessments', desc: 'Complete your career assessment to get recommendations.' },
    { title: 'View Results', to: '/results', desc: 'See your assessment results and insights.' },
    { title: 'Career Recommendations', to: '/recommendations', desc: 'Personalized career suggestions based on your answers.' },
    { title: 'Profile', to: '/profile', desc: 'View or update your profile and preferences.' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <div className="p-4 glass" style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="dashboard-title" style={{ color: '#000000ff' }}>Welcome back{user.name ? `, ${user.name.split(' ')[0]}` : ''}!</h2>
            <p className="dashboard-subtitle" style={{ color: '#000000ff' }}>Quick links to get you started</p>
          </div>
        </div>

        <div className="row">
          {cards.map((c, i) => (
            <div className="col-md-6 mb-3" key={i}>
              <Card as={Link} to={c.to} className="p-3 result-card" style={{ textDecoration: 'none' }}>
                <h5 className="title">{c.title}</h5>
                <p className="meta">{c.desc}</p>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
