import React, { useState } from "react";
import { Card, Modal, Button, ProgressBar } from "react-bootstrap";
import { motion } from "framer-motion";


const suggestions = [
  {
    id: "software",
    title: "Software Engineer",
    keywords: ["program", "code", "problem", "math", "computer"],
    description:
      "Software Engineers design, develop, and maintain computer applications and systems. They use programming languages such as Java, Python, and JavaScript to solve complex problems.",
    skills: ["Programming", "Analytical Thinking", "Problem-Solving"],
    growth: "High demand with global opportunities in AI, Web, and Cloud development.",
  },
  {
    id: "data",
    title: "Data Analyst",
    keywords: ["data", "analysis", "statistics", "excel"],
    description:
      "Data Analysts interpret and visualize data to support business decisions. They work with tools like Excel, SQL, and Power BI to uncover insights from complex datasets.",
    skills: ["Data Analysis", "Statistics", "Visualization Tools"],
    growth: "Rapid growth with the rise of data-driven decision-making.",
  },
  {
    id: "design",
    title: "Graphic Designer",
    keywords: ["design", "art", "creative", "visual"],
    description:
      "Graphic Designers craft creative visuals for branding, advertising, and digital media using software like Adobe Photoshop, Illustrator, and Figma.",
    skills: ["Creativity", "Color Theory", "Design Tools"],
    growth: "Strong demand across digital media, marketing, and entertainment.",
  },
  {
    id: "teacher",
    title: "Teacher",
    keywords: ["teach", "education", "mentor", "learn"],
    description:
      "Teachers guide and inspire students, fostering intellectual and emotional growth. They design lessons, evaluate performance, and promote lifelong learning.",
    skills: ["Communication", "Empathy", "Leadership"],
    growth: "Stable demand in schools, universities, and online education platforms.",
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Specialist",
    keywords: ["security", "network", "protect", "hacker"],
    description:
      "Cybersecurity Specialists protect organizations from digital threats by monitoring, testing, and securing computer systems.",
    skills: ["Networking", "Risk Analysis", "Security Tools"],
    growth: "High demand as cyber threats continue to evolve globally.",
  },
  {
    id: "marketing",
    title: "Digital Marketer",
    keywords: ["marketing", "seo", "content", "brand", "ads"],
    description:
      "Digital Marketers manage online campaigns to boost brand visibility through SEO, content creation, and analytics.",
    skills: ["SEO", "Social Media", "Copywriting"],
    growth: "Fast-growing with the expansion of e-commerce and online branding.",
  },
  {
    id: "ai",
    title: "AI Engineer",
    keywords: ["ai", "machine learning", "python", "automation", "data"],
    description:
      "AI Engineers develop intelligent systems using machine learning algorithms and neural networks for automation and predictive analytics.",
    skills: ["Machine Learning", "Python", "Mathematics"],
    growth: "Explosive growth as AI adoption expands across industries.",
  },
  {
    id: "doctor",
    title: "Doctor",
    keywords: ["health", "medicine", "care", "hospital"],
    description:
      "Doctors diagnose and treat patients, helping them recover from illnesses and maintain good health.",
    skills: ["Medical Knowledge", "Decision-Making", "Compassion"],
    growth: "Consistently in demand with growing global healthcare needs.",
  },
];

function scoreForText(text, keywords) {
  if (!text) return 0;
  const t = text.toLowerCase();
  return keywords.reduce((acc, k) => acc + (t.includes(k) ? 1 : 0), 0);
}

export default function Recommendations() {
  const data = JSON.parse(localStorage.getItem("assessmentData")) || {};
  const combined = `${data.subjects || ""} ${data.skills || ""} ${data.environment || ""}`;

  const scored = suggestions
    .map((s) => ({ ...s, score: scoreForText(combined, s.keywords) }))
    .sort((a, b) => b.score - a.score);

  const [selectedCareer, setSelectedCareer] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="container py-5"
    >
      <div className="glass p-4 rounded-4 shadow-lg">
        <h2 className="text-center fw-bold text-primary mb-2">
          🎯 Career Recommendations
        </h2>
        <p className="text-center text-muted mb-5">
          Based on your interests and skills, here are personalized career paths that might suit you best.
        </p>

        <div className="row">
          {scored.map((s) => (
            <motion.div
              className="col-md-4 mb-4"
              key={s.id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <Card
                className="p-4 text-center career-card shadow-sm border-0"
                style={{
                  background:
                    "linear-gradient(135deg, #f0f4ff, #e3f2fd)",
                  borderRadius: "16px",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedCareer(s)}
              >
                <h5 className="fw-bold mb-2 text-dark">{s.title}</h5>
                <p className="text-muted mb-3">
                  Match Score:{" "}
                  <span
                    className={`fw-bold ${
                      s.score >= 3
                        ? "text-success"
                        : s.score === 2
                        ? "text-warning"
                        : "text-danger"
                    }`}
                  >
                    {s.score}
                  </span>
                </p>
                <ProgressBar
                  now={(s.score / 5) * 100}
                  variant={s.score >= 3 ? "success" : s.score === 2 ? "warning" : "danger"}
                  style={{ height: 8, borderRadius: 10 }}
                />
                <p className="small text-muted mt-3">
                  {s.description.slice(0, 60)}...
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Detailed Info */}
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
              <p className="fs-5 text-dark mb-3">{selectedCareer.description}</p>
              <h6 className="fw-semibold text-secondary mb-2">
                Key Skills:
              </h6>
              <ul className="list-inline mb-3">
                {selectedCareer.skills.map((skill, idx) => (
                  <li
                    key={idx}
                    className="list-inline-item badge bg-primary-subtle text-primary fw-semibold p-2 rounded-pill me-2 mb-2"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
              <p className="text-muted">{selectedCareer.growth}</p>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setSelectedCareer(null)}>
                Close
              </Button>
              <Button
                variant="primary"
                onClick={() =>
                  alert(`Explore more about ${selectedCareer.title} career!`)
                }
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
