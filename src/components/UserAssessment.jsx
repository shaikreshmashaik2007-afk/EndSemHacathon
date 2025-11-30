// src/components/UserAssessment.jsx
import React, { useState, useEffect } from "react";
import { Button, Card, Modal, ProgressBar, Form } from "react-bootstrap";
import { motion } from "framer-motion";
import { useTests } from "../context/TestsContext";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function UserAssessment() {
  const { tests, submitAssessment, submissions } = useTests();
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [result, setResult] = useState(null);

  // Timer setup
  useEffect(() => {
    if (selectedTest) setTimeLeft(selectedTest.duration || 300);
  }, [selectedTest]);

  useEffect(() => {
    if (!selectedTest || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (sec) =>
    `${Math.floor(sec / 60)}:${(sec % 60).toString().padStart(2, "0")}`;

  const handleSubmit = (auto = false) => {
    const res = submitAssessment(selectedTest.id, answers);
    setResult(res);
    localStorage.setItem("assessmentData", JSON.stringify(res));
  };

  // Pie chart colors
  const COLORS = ["#28a745", "#dc3545"];

  // Results analytics data
  const analyticsData =
    result && [
      { name: "Correct Answers", value: result.score },
      { name: "Wrong Answers", value: result.total - result.score },
    ];

  // ✅ --- SELECT TEST SCREEN ---
  if (!selectedTest && !result)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="d-flex justify-content-center align-items-center"
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#E3F2FD,#BBDEFB)",
        }}
      >
        <Card className="shadow-lg p-5 text-center" style={{ borderRadius: 16, width: 500 }}>
          <h2 className="fw-bold mb-4 text-primary">🧠 Choose Assessment</h2>
          {tests.filter((t) => t.active).length === 0 ? (
            <p className="text-muted">No active assessments available.</p>
          ) : (
            tests
              .filter((t) => t.active)
              .map((t) => (
                <Button
                  key={t.id}
                  onClick={() => setSelectedTest(t)}
                  className="w-100 mb-3 fw-semibold"
                  style={{
                    background: "linear-gradient(90deg,#1976D2,#42A5F5)",
                    border: "none",
                    borderRadius: 10,
                  }}
                >
                  {t.title} ({Math.round((t.duration || 300) / 60)} min)
                </Button>
              ))
          )}
        </Card>
      </motion.div>
    );

  // ✅ --- RESULT SCREEN ---
  if (result)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#E3F2FD,#E0F7FA)",
          padding: "60px 0",
        }}
      >
        <div className="container text-center">
          <Card className="shadow-lg p-5 mb-5" style={{ borderRadius: 20, maxWidth: 700, margin: "0 auto" }}>
            <h2 className="fw-bold text-primary mb-3">{selectedTest.title}</h2>
            <h4 className="mb-4">
              Your Score:{" "}
              <span className="text-success">
                {result.score}/{result.total}
              </span>{" "}
              ({result.percent}%)
            </h4>

            {/* Pie Chart for Analytics */}
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={analyticsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={120}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}`}
                >
                  {analyticsData.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>

            <Button
              variant="primary"
              className="mt-3"
              onClick={() => {
                setResult(null);
                setSelectedTest(null);
              }}
            >
              Back to Tests
            </Button>
          </Card>

          {/* Past Submissions Analytics */}
          {submissions.length > 0 && (
            <Card
              className="shadow-sm p-4 mt-4"
              style={{ maxWidth: 700, margin: "0 auto", borderRadius: 16 }}
            >
              <h5 className="text-start fw-bold mb-3 text-primary">
                📊 Your Assessment History
              </h5>
              {submissions.map((s, i) => (
                <div
                  key={s.id}
                  className="d-flex justify-content-between align-items-center mb-2 p-2 border rounded"
                  style={{ backgroundColor: "#f8f9fa" }}
                >
                  <div>
                    <strong>{tests.find((t) => t.id === s.testId)?.title}</strong>
                    <div className="text-muted" style={{ fontSize: "0.9rem" }}>
                      Taken on {s.date}
                    </div>
                  </div>
                  <div>
                    <span
                      className={`fw-bold ${
                        s.percent >= 50 ? "text-success" : "text-danger"
                      }`}
                    >
                      {s.percent}%
                    </span>
                  </div>
                </div>
              ))}
            </Card>
          )}
        </div>
      </motion.div>
    );

  // ✅ --- ASSESSMENT SCREEN ---
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#E3F2FD,#C5CAE9)",
        padding: "50px 0",
      }}
    >
      <div className="container">
        <Card
          className="shadow-lg p-5"
          style={{ borderRadius: 20, background: "#fff" }}
        >
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <h3 className="fw-bold text-primary mb-0">{selectedTest.title}</h3>
              <p className="text-muted mb-0">
                Answer all questions carefully.
              </p>
            </div>
            <div className="text-end">
              <h5 className="text-danger fw-bold mb-2">
                ⏳ {formatTime(timeLeft)}
              </h5>
              <ProgressBar
                now={
                  (Object.keys(answers).length /
                    selectedTest.questions.length) *
                  100
                }
                style={{ height: 8, borderRadius: 10 }}
              />
            </div>
          </div>

          {selectedTest.questions.map((q, i) => (
            <div key={q.id} className="mb-4">
              <h5 className="fw-semibold mb-3">
                {i + 1}. {q.text}
              </h5>
              {q.options.map((o) => (
                <div
                  key={o.id}
                  className={`p-3 mb-2 rounded border ${
                    answers[q.id] === o.id
                      ? "border-primary bg-light"
                      : "border-secondary-subtle"
                  }`}
                  style={{
                    cursor: "pointer",
                    transition: "0.2s",
                  }}
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [q.id]: o.id }))
                  }
                >
                  <Form.Check
                    type="radio"
                    name={q.id}
                    id={o.id}
                    checked={answers[q.id] === o.id}
                    label={o.text}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: o.id }))
                    }
                  />
                </div>
              ))}
            </div>
          ))}

          <div className="text-end mt-4">
            <Button variant="success" onClick={() => setShowConfirm(true)}>
              Submit Assessment
            </Button>
          </div>
        </Card>
      </div>

      <Modal show={showConfirm} onHide={() => setShowConfirm(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Submission</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to submit your answers? You can’t change them
          later.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirm(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              handleSubmit();
              setShowConfirm(false);
            }}
          >
            Yes, Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </motion.div>
  );
}
