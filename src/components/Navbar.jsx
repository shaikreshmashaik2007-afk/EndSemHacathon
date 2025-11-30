import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Navbar as BNavbar, Nav, Container, Button } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import { motion } from "framer-motion";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <motion.div
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="navbar-wrapper"
    >
      <BNavbar expand="lg" className="glass-navbar py-2">
        <Container>
          <BNavbar.Brand as={Link} to="/" className="brand">  
            
            {/* 👉 Updated logo */}
            <img 
              src="/logo.svg" 
              alt="logo" 
              className="brand-icon"
              style={{ width: "28px", height: "28px", marginRight: "8px" }}
            />

            <span className="brand-text">Career Assessment</span>
          </BNavbar.Brand>

          <BNavbar.Toggle aria-controls="basic-navbar-nav" />
          <BNavbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/" active={location.pathname === "/"}>Home</Nav.Link>

              {user ? (
                user.role === "admin" ? (
                  <>
                    <Nav.Link as={Link} to="/admin">Dashboard</Nav.Link>
                    <Nav.Link as={Link} to="/admin/tests">Manage Tests</Nav.Link>
                    <Nav.Link as={Link} to="/admin/students">Students</Nav.Link>
                    <Nav.Link as={Link} to="/admin/analytics">Analytics</Nav.Link>
                    <Nav.Link as={Link} to="/admin/settings">Settings</Nav.Link>
                  </>
                ) : (
                  <>
                    <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
                    <Nav.Link as={Link} to="/assessments">Take Assessment</Nav.Link>
                    <Nav.Link as={Link} to="/results">View Results</Nav.Link>
                    <Nav.Link as={Link} to="/recommendations">Recommendations</Nav.Link>
                    <Nav.Link as={Link} to="/careers">Careers</Nav.Link>
                    <Nav.Link as={Link} to="/profile">Profile</Nav.Link>
                  </>
                )
              ) : (
                <>
                  <Nav.Link as={Link} to="/assessments">Assessments</Nav.Link>
                  <Nav.Link as={Link} to="/careers">Careers</Nav.Link>
                </>
              )}

              {!user ? (
                <>
                  <Nav.Link as={Link} to="/login">Login</Nav.Link>
                  <Button 
                    as={Link} 
                    to="/signup" 
                    variant="outline-light" 
                    className="ms-2 signup-btn"
                  >
                    Sign Up
                  </Button>
                </>
              ) : (
                <div className="nav-user ms-3 d-flex align-items-center">
                  <FaUserCircle size={20} className="me-2" />
                  <span className="me-3 user-email">{user.name || user.email}</span>
                  <Button variant="outline-light" size="sm" onClick={handleLogout}>
                    Logout
                  </Button>
                </div>
              )}
            </Nav>
          </BNavbar.Collapse>
        </Container>
      </BNavbar>
    </motion.div>
  );
}

export default Navbar;
