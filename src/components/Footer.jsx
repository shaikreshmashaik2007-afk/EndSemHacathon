import React from "react";
import { Container } from "react-bootstrap";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="app-footer">
      <Container className="d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div className="footer-left">
          <strong>Career Assessment Tool</strong> — built with ❤️
        </div>
        <div className="footer-right mt-2 mt-md-0">
          <a className="me-3 footer-link" href="#" aria-label="Github"><FaGithub /></a>
          <a className="me-3 footer-link" href="#" aria-label="LinkedIn"><FaLinkedin /></a>
          <span className="text-muted small">© {new Date().getFullYear()}</span>
        </div>
      </Container>
    </footer>
  );
}
