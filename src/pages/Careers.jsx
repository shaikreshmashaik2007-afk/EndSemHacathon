import React, { useState } from "react";
import { Card, Modal, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import "./Careers.css";

const careers = [
  {
    title: "Software Engineer",
    desc: "Design and develop software systems and applications.",
    details:
      "Software Engineers build and maintain computer applications, operating systems, and networks. They collaborate with teams using languages like Python, Java, or JavaScript to solve problems and innovate digital products.",
    skills: ["Programming", "Problem-Solving", "Teamwork"],
  },
  {
    title: "Data Analyst",
    desc: "Analyze and visualize data to support decision-making.",
    details:
      "Data Analysts interpret complex datasets to help businesses make data-driven decisions. They use tools like Excel, SQL, Power BI, and Python to visualize insights and trends.",
    skills: ["Analytical Thinking", "Statistics", "Communication"],
  },
  {
    title: "Graphic Designer",
    desc: "Create visuals for digital and print media.",
    details:
      "Graphic Designers craft visually compelling content for branding, social media, websites, and advertising. They use tools like Adobe Illustrator, Photoshop, and Figma.",
    skills: ["Creativity", "Design Tools", "Attention to Detail"],
  },
  {
    title: "Teacher",
    desc: "Educate and mentor students in various subjects.",
    details:
      "Teachers inspire and guide students through lessons, projects, and personalized learning. They play a key role in shaping future generations.",
    skills: ["Patience", "Communication", "Subject Expertise"],
  },
  {
    title: "Cybersecurity Specialist",
    desc: "Protect systems and networks from security breaches.",
    details:
      "Cybersecurity Specialists safeguard digital assets by monitoring systems, responding to threats, and ensuring compliance with security protocols.",
    skills: ["Networking", "Risk Analysis", "Security Tools"],
  },
  {
    title: "Digital Marketer",
    desc: "Manage online marketing strategies and campaigns.",
    details:
      "Digital Marketers use SEO, social media, content, and ads to build brand awareness and drive customer engagement.",
    skills: ["SEO", "Creativity", "Data Analytics"],
  },
  {
    title: "Civil Engineer",
    desc: "Plan and construct infrastructure projects.",
    details:
      "Civil Engineers design and oversee the construction of roads, bridges, and buildings while ensuring safety and sustainability.",
    skills: ["Project Management", "Mathematics", "Design Software"],
  },
  {
    title: "Doctor",
    desc: "Diagnose and treat medical conditions.",
    details:
      "Doctors work in hospitals and clinics, diagnosing illnesses and providing treatments to improve patient health and well-being.",
    skills: ["Medical Knowledge", "Empathy", "Decision Making"],
  },
  {
    title: "Entrepreneur",
    desc: "Create and manage new business ventures.",
    details:
      "Entrepreneurs develop innovative ideas into successful startups or businesses. They take risks, manage resources, and lead teams to achieve growth.",
    skills: ["Leadership", "Creativity", "Financial Planning"],
  },
  {
    title: "AI Engineer",
    desc: "Develop intelligent systems and machine learning models.",
    details:
      "AI Engineers build algorithms that enable computers to learn and make decisions. They use Python, TensorFlow, and data science tools to create smart applications.",
    skills: ["Machine Learning", "Math", "Programming"],
  },
];

export default function Careers() {
  const [selectedCareer, setSelectedCareer] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="container py-5"
    >
      <div className="glass p-4 rounded-4 shadow-lg">
        <h2 className="careers-title text-center fw-bold mb-2 text-primary">
          🌟 Explore Career Options
        </h2>
        <p className="careers-subtitle text-center mb-5 text-muted">
          Discover career paths aligned with your skills and interests.
        </p>

        <div className="row">
          {careers.map((career, i) => (
            <motion.div
              className="col-md-4 mb-4"
              key={i}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Card
                className="p-4 career-card text-center shadow-sm border-0"
                style={{
                  background: "linear-gradient(135deg,#f5f9ff,#e8f0fe)",
                  borderRadius: "16px",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedCareer(career)}
              >
                <h5 className="fw-bold mb-2 text-dark">{career.title}</h5>
                <p className="text-muted mb-0">{career.desc}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Career Info Modal */}
      <Modal
        show={!!selectedCareer}
        onHide={() => setSelectedCareer(null)}
        centered
        size="lg"
        backdrop="static"
      >
        {selectedCareer && (
          <>
            <Modal.Header closeButton>
              <Modal.Title className="fw-bold text-primary">
                {selectedCareer.title}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <p className="text-dark fs-5 mb-3">{selectedCareer.details}</p>
              <h6 className="fw-semibold text-secondary mb-2">
                Key Skills:
              </h6>
              <ul className="list-inline">
                {selectedCareer.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="list-inline-item badge bg-primary-subtle text-primary fw-semibold p-2 rounded-pill me-2 mb-2"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Modal.Body>
            <Modal.Footer>
              <Button
                variant="secondary"
                onClick={() => setSelectedCareer(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() => alert(`Explore ${selectedCareer.title} career further!`)}
              >
                Learn More
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </motion.div>
  );
}
