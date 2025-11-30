import React from 'react';
import { Card, Table, Button, Badge } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaEnvelope, FaEdit, FaBan } from 'react-icons/fa';

export default function Students() {
  const users = JSON.parse(localStorage.getItem('users')) || [];
  const students = users.filter(u => u.role === 'student');

  const handleEmail = (email) => {
    window.location.href = `mailto:${email}`;
  };

  const handleToggleAccess = (email) => {
    const updatedUsers = users.map(u => {
      if (u.email === email) {
        return { ...u, blocked: !u.blocked };
      }
      return u;
    });
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    // Force re-render by updating state (in a real app, we'd use useState)
    window.location.reload();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="glass p-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h3>Students</h3>
            <p className="text-muted mb-0">Manage student accounts and access</p>
          </div>
          <div className="d-flex gap-2">
            <Badge bg="primary" className="p-2">
              Total: {students.length}
            </Badge>
            <Badge bg="success" className="p-2">
              Active: {students.filter(s => !s.blocked).length}
            </Badge>
          </div>
        </div>

        <Table hover responsive>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Assessments</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={index}>
                <td>{student.name || 'Not Set'}</td>
                <td>{student.email}</td>
                <td>
                  {student.assessments?.length || 0}
                </td>
                <td>
                  <Badge bg={student.blocked ? 'danger' : 'success'}>
                    {student.blocked ? 'Blocked' : 'Active'}
                  </Badge>
                </td>
                <td>
                  <Button 
                    variant="link" 
                    className="me-2"
                    onClick={() => handleEmail(student.email)}
                  >
                    <FaEnvelope />
                  </Button>
                  <Button 
                    variant="link" 
                    className={student.blocked ? 'text-success' : 'text-danger'}
                    onClick={() => handleToggleAccess(student.email)}
                  >
                    <FaBan />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </motion.div>
  );
}