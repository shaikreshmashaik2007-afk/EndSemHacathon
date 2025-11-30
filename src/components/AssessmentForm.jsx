import React, { useEffect, useState } from "react";
import { Button, Form, ProgressBar, Modal } from "react-bootstrap";
import { motion } from "framer-motion";
import { useTests } from "../context/TestsContext";

export default function AssessmentForm() {
  const { tests, submitAssessment } = useTests();
  const [selectedTest, setSelectedTest] = useState(null);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [showConfirm, setShowConfirm] = useState(false);
  const [result, setResult] = useState(null);

  // When test is selected, set timer (default 5 min)
  useEffect(() => {
    if (selectedTest) {
      setTimeLeft(300);
    }
  }, [selectedTest]);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0 && selectedTest && !result) {
      handleSubmit(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Submit answers
  const handleSubmit = (auto = false) => {
    submitAssessment(selectedTest.id, answers);
    let score = 0;
    selectedTest.questions.forEach((q) => {
      if (answers[q.id] === q.correctOption) score++;
    });
    setResult({ score, total: selectedTest.questions.length, auto });
  };

  // If no test selected yet
  if (!selectedTest && !result) {
    return (
      <motion.div
        className="d-flex flex-column justify-content-center align-items-center"
        style={{
          height: "100vh",
          background: "linear-gradient(135deg, #74ABE2, #5563DE)",
          color: "white",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div
          className="bg-white text-dark shadow-lg rounded-4 p-5"
          style={{
            width: "400px",
            background: "rgba(255,255,255,0.95)",
            backdropFilter: "blur(10px)",
          }}
        >
          <h2 className="fw-bold text-center mb-4 text-primary">
            🧠 Choose Your Assessment
          </h2>
          {tests.filter((t) => t.active).length === 0 ? (
            <p className="text-muted text-center mb-0">
              No active assessments available right now.
            </p>
          ) : (
            tests
              .filter((t) => t.active)
              .map((test) => (
                <Button
                  key={test.id}
                  className="w-100 mb-3 fw-semibold py-2"
                  style={{
                    borderRadius: "12px",
                    background:
                      "linear-gradient(90deg, #007bff 0%, #00c6ff 100%)",
                    border: "none",
                  }}
                  onClick={() => setSelectedTest(test)}
                >
                  {test.title}
                </Button>
              ))
          )}
        </div>
      </motion.div>
    );
  }

  // Results page
  if (result) {
    return (
      <motion.div
        className="d-flex flex-column justify-content-center align-items-center text-center"
        style={{
          height: "100vh",
          background: "linear-gradient(135deg, #E0EAFC, #CFDEF3)",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div
          className="bg-white rounded-4 shadow-lg p-5"
          style={{ width: "420px" }}
        >
          <h2 className="fw-bold text-primary mb-3">
            {result.auto ? "⏰ Time’s Up!" : "🎉 Test Completed!"}
          </h2>
          <h4 className="mb-4 text-dark">
            Your Score:{" "}
            <span className="text-success">
              {result.score}/{result.total}
            </span>
          </h4>
          <Button
            variant="primary"
            onClick={() => {
              setSelectedTest(null);
              setResult(null);
              setAnswers({});
            }}
          >
            Back to Tests
          </Button>
        </div>
      </motion.div>
    );
  }

  // Progress calculation
  const progress =
    (Object.keys(answers).length / selectedTest.questions.length) * 100;

  // Assessment screen
  return (
    <motion.div
      className="exam-screen"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #E0EAFC, #CFDEF3)",
        padding: "40px 100px",
        overflowY: "auto",
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-primary mb-1">{selectedTest.title}</h2>
          <p className="text-muted mb-0">Answer all questions carefully.</p>
        </div>
        <div className="text-end">
          <h5 className="text-danger fw-bold">
            ⏳ Time Left: {formatTime(timeLeft)}
          </h5>
          <ProgressBar
            now={progress}
            className="mt-2"
            style={{
              height: "8px",
              borderRadius: "20px",
              backgroundColor: "#e3f2fd",
            }}
          />
        </div>
      </div>

      {/* Questions Section */}
      <Form
        className="bg-white shadow-lg rounded-4 p-5"
        style={{
          minHeight: "70vh",
          fontSize: "1.1rem",
          lineHeight: "1.6",
        }}
      >
        {selectedTest.questions.map((q, index) => (
          <div
            key={q.id}
            className="mb-5 p-4 rounded-4"
            style={{
              border: "1px solid #e0e0e0",
              backgroundColor: "#f9fbff",
            }}
          >
            <h5 className="fw-semibold text-dark mb-3">
              {index + 1}. {q.text}
            </h5>

            {q.options && q.options.length > 0 ? (
              q.options.map((o) => (
                <div
                  key={o.id}
                  className="form-check mb-2 p-2 rounded"
                  style={{
                    backgroundColor:
                      answers[q.id] === o.id ? "#e3f2fd" : "transparent",
                    transition: "0.3s",
                  }}
                >
                  <Form.Check
                    type="radio"
                    name={q.id}
                    id={`${q.id}-${o.id}`}
                    label={<span className="fs-6">{o.text}</span>}
                    checked={answers[q.id] === o.id}
                    onChange={() =>
                      setAnswers((prev) => ({ ...prev, [q.id]: o.id }))
                    }
                  />
                </div>
              ))
            ) : (
              <p className="text-muted fst-italic">
                No options available for this question.
              </p>
            )}
          </div>
        ))}
      </Form>

      {/* Submit Button */}
      <div className="d-flex justify-content-end mt-4">
        <Button
          variant="success"
          size="lg"
          className="px-4 py-2 fw-semibold shadow-sm"
          onClick={() => setShowConfirm(true)}
        >
          Submit Assessment
        </Button>
      </div>

      {/* Confirmation Modal */}
      <Modal
        show={showConfirm}
        onHide={() => setShowConfirm(false)}
        centered
        backdrop="static"
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirm Submission</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to submit your answers? Once submitted, you
          cannot change them.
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
