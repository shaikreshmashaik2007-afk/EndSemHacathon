import React from "react";
import ResultCard from "../components/ResultCard";
import { Button, Card, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import "../pages/Dashboard.css";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const assessmentData = JSON.parse(localStorage.getItem("assessmentData"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    window.location.href = "/login";
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <div className="glass p-4">
  <h4 className="dashboard-welcome" style={{ color: '#ffffff' }}>Welcome back, {user?.name || user?.email}!</h4>
        <Row className="mt-3">
          <Col md={8}>
            <Card className="p-3">
              <h5 className="card-title" style={{ color: '#ffffff' }}>Assessment Summary</h5>
              <p className="dashboard-subtitle" style={{ color: '#ffffff' }}>Quick links to get you started</p>
              {assessmentData ? (
                <>
                  <p><strong>Subjects:</strong> {assessmentData.subjects}</p>
                  <p><strong>Environment:</strong> {assessmentData.environment}</p>
                  <p><strong>Skills:</strong> {assessmentData.skills}</p>
                </>
              ) : <p className="text-muted">No assessment yet</p>}

              <div className="mt-3">
                <Button href="/assessments" className="me-2">Take Assessment</Button>
                <Button variant="outline-light" onClick={handleLogout}>Logout</Button>
              </div>
            </Card>
          </Col>
          <Col md={4}>
            <ResultCard />
          </Col>
        </Row>
      </div>
    </motion.div>
  );
}
