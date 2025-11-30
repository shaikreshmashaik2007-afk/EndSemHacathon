import React, { useState } from 'react';
import { Card, Form, Button, ButtonGroup, OverlayTrigger, Tooltip as BSTooltip } from 'react-bootstrap';
import { 
  AreaChart, Area, BarChart, Bar, PieChart, Pie, 
  Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, RadialBarChart, RadialBar
} from 'recharts';
import { FaGraduationCap, FaChartLine, FaCheckCircle } from 'react-icons/fa';

// Mock data - in a real app, this would come from your backend
// Mock data for demonstration
const mockData = {
  activityData: [
    { date: 'Mon', assessments: 15, newUsers: 5, completionRate: 85 },
    { date: 'Tue', assessments: 20, newUsers: 8, completionRate: 90 },
    
    { date: 'Wed', assessments: 18, newUsers: 6, completionRate: 88 },
    { date: 'Thu', assessments: 25, newUsers: 10, completionRate: 92 },
    { date: 'Fri', assessments: 22, newUsers: 7, completionRate: 87 },
    { date: 'Sat', assessments: 12, newUsers: 3, completionRate: 83 },
    { date: 'Sun', assessments: 10, newUsers: 2, completionRate: 80 },
  ],
  careerData: [
    { name: 'Technology', value: 35, growth: '+12%' },
    { name: 'Business', value: 25, growth: '+8%' },
    { name: 'Healthcare', value: 20, growth: '+15%' },
    { name: 'Education', value: 15, growth: '+5%' },
    { name: 'Others', value: 5, growth: '+3%' },
  ],
  performanceData: [
    { name: 'Response Time', value: 95, target: 98 },
    { name: 'System Uptime', value: 99.9, target: 99.9 },
    { name: 'Assessment Completion', value: 87, target: 90 },
    { name: 'User Satisfaction', value: 4.5, target: 4.8 },
  ]
};

const COLORS = ['#4277f7', '#2ecc71', '#e67e22', '#9b59b6', '#34495e'];
const timeRanges = ['Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'Last Year'];

export default function AdminStats() {
  const [timeRange, setTimeRange] = useState('Last 7 Days');
  const [selectedMetrics, setSelectedMetrics] = useState(['assessments', 'newUsers']);
  
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const students = users.filter(u => u.role === 'student');
  const activeStudents = students.filter(s => !s.blocked);
  const completedAssessments = students.reduce((acc, s) => acc + (s.assessments?.length || 0), 0);

  // Calculate performance metrics
  const avgCompletionTime = 15; // minutes
  const systemUptimePercent = 99.9;
  const avgResponseTime = 0.8; // seconds

  const stats = [
    {
      icon: FaGraduationCap,
      title: 'Total Students',
      value: students.length,
      color: '#4277f7',
      change: '+5% this week'
    },
    {
      icon: FaCheckCircle,
      title: 'Completed Assessments',
      value: completedAssessments,
      color: '#2ecc71',
      change: '+12% this week'
    },
    {
      icon: FaChartLine,
      title: 'Active Students',
      value: activeStudents.length,
      color: '#e67e22',
      change: '+3% this week'
    }
  ];

  return (
    <div className="admin-stats">
      {/* Stats Cards */}
      <div className="grid-container grid-4">
        {stats.map((stat, index) => (
          <Card key={index} className="card-glass">
            <div className="d-flex align-items-center">
              <div 
                className="icon-wrapper rounded-circle me-3"
                style={{ 
                  background: `${stat.color}22`,
                  color: stat.color
                }}
              >
                <stat.icon size={24} />
              </div>
              <div>
                <h6 className="mb-1 text-muted">{stat.title}</h6>
                <h3 className="mb-0">{stat.value}</h3>
                <small style={{ color: '#2ecc71' }}>{stat.change}</small>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Time Range Selector */}
      <div className="d-flex justify-content-between align-items-center my-4">
        <ButtonGroup>
          {timeRanges.map(range => (
            <Button
              key={range}
              variant={timeRange === range ? "primary" : "outline-light"}
              onClick={() => setTimeRange(range)}
              size="sm"
            >
              {range}
            </Button>
          ))}
        </ButtonGroup>
        
        <Form.Group className="d-flex align-items-center">
          <Form.Label className="me-2 mb-0">Metrics:</Form.Label>
          <Form.Select
            size="sm"
            style={{ width: 200 }}
            value={selectedMetrics.join(',')}
            onChange={(e) => setSelectedMetrics(e.target.value.split(','))}
          >
            <option value="assessments,newUsers">Assessments & New Users</option>
            <option value="assessments,completionRate">Assessments & Completion Rate</option>
            <option value="newUsers,completionRate">New Users & Completion Rate</option>
          </Form.Select>
        </Form.Group>
      </div>

      {/* Charts Grid */}
      <div className="grid-container grid-2">
        {/* Activity Chart */}
        <Card className="card-glass">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="card-title mb-0">Platform Activity</h5>
            <OverlayTrigger
              placement="top"
              overlay={<BSTooltip>Combined metrics over time</BSTooltip>}
            >
              <Button variant="link" className="text-muted p-0">
                <small>?</small>
              </Button>
            </OverlayTrigger>
          </div>
          <div className="p-3">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={mockData.activityData}>
                {selectedMetrics.includes('assessments') && (
                  <defs>
                    <linearGradient id="colorAssessments" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4277f7" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#4277f7" stopOpacity={0.01}/>
                    </linearGradient>
                  </defs>
                )}
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="date" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                />
                <Legend />
                {selectedMetrics.includes('assessments') && (
                  <Area
                    type="monotone"
                    dataKey="assessments"
                    name="Assessments"
                    stroke="#4277f7"
                    fill="url(#colorAssessments)"
                  />
                )}
                {selectedMetrics.includes('newUsers') && (
                  <Area
                    type="monotone"
                    dataKey="newUsers"
                    name="New Users"
                    stroke="#2ecc71"
                    fill="rgba(46,204,113,0.1)"
                  />
                )}
                {selectedMetrics.includes('completionRate') && (
                  <Area
                    type="monotone"
                    dataKey="completionRate"
                    name="Completion Rate %"
                    stroke="#e67e22"
                    fill="rgba(230,126,34,0.1)"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Career Trends */}
        <Card className="card-glass">
          <div className="card-header d-flex justify-content-between align-items-center">
            <h5 className="card-title mb-0">Career Path Trends</h5>
            <OverlayTrigger
              placement="top"
              overlay={<BSTooltip>Distribution of career interests with growth indicators</BSTooltip>}
            >
              <Button variant="link" className="text-muted p-0">
                <small>?</small>
              </Button>
            </OverlayTrigger>
          </div>
          <div className="p-3">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={mockData.careerData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {mockData.careerData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    background: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.1)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="chart-legend mt-3">
              {mockData.careerData.map((item, index) => (
                <div key={index} className="d-flex align-items-center justify-content-between mb-2">
                  <div className="d-flex align-items-center">
                    <div 
                      className="legend-color me-2"
                      style={{ 
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: COLORS[index % COLORS.length]
                      }}
                    />
                    <small className="text-muted">{item.name}</small>
                  </div>
                  <div className="d-flex align-items-center">
                    <small className="me-2">{item.value}%</small>
                    <small style={{ color: '#2ecc71' }}>{item.growth}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card className="card-glass mt-4">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h5 className="card-title mb-0">System Performance</h5>
          <OverlayTrigger
            placement="top"
            overlay={<BSTooltip>Key performance indicators vs targets</BSTooltip>}
          >
            <Button variant="link" className="text-muted p-0">
              <small>?</small>
            </Button>
          </OverlayTrigger>
        </div>
        <div className="p-3">
          <div className="grid-container grid-4">
            {mockData.performanceData.map((metric, index) => (
              <div key={index} className="text-center">
                <div style={{ width: '100%', height: 100 }}>
                  <ResponsiveContainer>
                    <RadialBarChart
                      innerRadius="60%"
                      outerRadius="100%"
                      data={[{ ...metric, fill: COLORS[index % COLORS.length] }]}
                      startAngle={90}
                      endAngle={-270}
                    >
                      <RadialBar
                        background
                        dataKey="value"
                        cornerRadius={30}
                      />
                    </RadialBarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-2">
                  <small className="text-muted d-block">{metric.name}</small>
                  <strong>{metric.value}</strong>
                  <small className="text-muted"> / {metric.target}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}