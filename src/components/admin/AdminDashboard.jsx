import React from 'react';
import { Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FaChartLine, FaUsers, FaClipboardList, FaCog, FaTachometerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import PageWrapper from '../layout/PageWrapper';
import AdminStats from './AdminStats';

const cards = [
  { 
    icon: FaTachometerAlt,
    title: 'Overview',
    desc: 'View assessment statistics and platform metrics',
    to: '/admin',
    color: '#4277f7'
  },
  {
    icon: FaClipboardList,
    title: 'Manage Tests',
    desc: 'Create and edit assessment questions',
    to: '/admin/tests',
    color: '#2ecc71'
  },
  {
    icon: FaUsers,
    title: 'Students',
    desc: 'View and manage student accounts',
    to: '/admin/students',
    color: '#e67e22'
  },
  {
    icon: FaChartLine,
    title: 'Analytics',
    desc: 'Detailed reports and insights',
    to: '/admin/analytics',
    color: '#9b59b6'
  },
  {
    icon: FaCog,
    title: 'Settings',
    desc: 'Configure platform settings',
    to: '/admin/settings',
    color: '#34495e'
  }
];

export default function AdminDashboard() {
  const adminUser = JSON.parse(localStorage.getItem('loggedInUser'));

  return (
    <PageWrapper
       title={
    <span style={{ color: "black" }}>
      Admin Dashboard
    </span>
    }
      subtitle={
    <span style={{ color: "black" }}>
      Welcome back, {adminUser?.name || 'Admin'}
    </span>
    }

    >
      {/* Analytics Stats */}
      <AdminStats />

      <div className="grid-container grid-3">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{ translateY: -5 }}
            transition={{ duration: 0.2 }}
          >
            <Card 
              as={Link} 
              to={card.to}
              className="card-glass h-100"
              style={{ textDecoration: 'none' }}
            >
              <div className="d-flex align-items-center mb-3">
                <div 
                  className="icon-wrapper rounded p-3 me-3" 
                  style={{ background: `${card.color}22`, color: card.color }}
                >
                  <card.icon size={24} />
                </div>
                <h4 className="mb-0">{card.title}</h4>
              </div>
              <p className="text-muted mb-0">{card.desc}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </PageWrapper>
  );
}