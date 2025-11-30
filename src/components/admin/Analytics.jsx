import React from 'react';
import { Card, Row, Col } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { 
  FaUserGraduate, 
  FaChartLine, 
  FaClipboardCheck, 
  FaClock 
} from 'react-icons/fa';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const data = [
  { name: 'Mon', assessments: 4 },
  { name: 'Tue', assessments: 3 },
  { name: 'Wed', assessments: 7 },
  { name: 'Thu', assessments: 5 },
  { name: 'Fri', assessments: 6 },
  { name: 'Sat', assessments: 2 },
  { name: 'Sun', assessments: 3 },
];

const pieData = [
  { name: 'Technology', value: 45 },
  { name: 'Business', value: 25 },
  { name: 'Arts', value: 15 },
  { name: 'Education', value: 15 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

export default function Analytics() {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const students = users.filter(u => u.role === 'student');
  const tests = JSON.parse(localStorage.getItem('tests')) || [];
  
  const stats = [
    {
      icon: FaUserGraduate,
      title: 'Total Students',
      value: students.length,
      color: '#4277f7'
    },
    {
      icon: FaChartLine,
      title: 'Assessments',
      value: tests.length,
      color: '#2ecc71'
    },
    {
      icon: FaClipboardCheck,
      title: 'Completion Rate',
      value: '78%',
      color: '#e67e22'
    },
    {
      icon: FaClock,
      title: 'Avg. Time',
      value: '24m',
      color: '#9b59b6'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Row className="mb-4">
        {stats.map((stat, index) => (
          <Col md={3} sm={6} className="mb-4" key={index}>
            <Card className="glass p-3">
              <div className="d-flex align-items-center">
                <div 
                  className="rounded p-3 me-3"
                  style={{ background: `${stat.color}22`, color: stat.color }}
                >
                  <stat.icon size={24} />
                </div>
                <div>
                  <div className="text-muted small">{stat.title}</div>
                  <h4 className="mb-0">{stat.value}</h4>
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row>
        <Col md={8} className="mb-4">
          <Card className="glass p-4">
            <h4 className="mb-4">Assessment Trends</h4>
            <div style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="assessmentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4277f7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#4277f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="assessments" 
                    stroke="#4277f7" 
                    fillOpacity={1} 
                    fill="url(#assessmentGradient)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="glass p-4">
            <h4 className="mb-4">Career Interests</h4>
            <div style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </Col>
      </Row>
    </motion.div>
  );
}