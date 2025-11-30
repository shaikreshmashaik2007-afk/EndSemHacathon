// src/components/admin/ManageTests.jsx
import React, { useState } from "react";
import {
  Container,
  Accordion,
  Card,
  Button,
  Form,
  Modal,
  ListGroup,
} from "react-bootstrap";
import { motion } from "framer-motion";
import { FaPlus, FaTrash, FaCheck, FaEdit, FaSave } from "react-icons/fa";
import { useTests } from "../../context/TestsContext"; // ✅ fixed import path

export default function ManageTests() {
  const {
    tests,
    addTest,
    updateTest,
    deleteTest,
    addQuestionToTest,
    updateQuestionText,
    removeQuestionFromTest,
    addOptionToQuestion,
    updateOptionText,
    removeOptionFromQuestion,
    setCorrectOption,
    getTestAnalytics,
  } = useTests();

  const [showModal, setShowModal] = useState(false);
  const [editTest, setEditTest] = useState(null);
  const [formData, setFormData] = useState({ title: "", duration: 300, active: true });
  const [questionText, setQuestionText] = useState("");
  const [optionMap, setOptionMap] = useState({});

  const openNew = () => {
    setEditTest(null);
    setFormData({ title: "", duration: 300, active: true });
    setShowModal(true);
  };

  const openEdit = (test) => {
    setEditTest(test);
    setFormData({ title: test.title, duration: test.duration, active: test.active });
    setShowModal(true);
  };

  const handleSave = () => {
    if (editTest) {
      updateTest(editTest.id, formData);
    } else {
      addTest(formData);
    }
    setShowModal(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
      <Container fluid className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <h2 className="fw-bold" style={{ color: "white" }}>🧩 Test Management Dashboard</h2>
            <p className="text-muted mb-0">
              Create, update, and analyze professional assessments.
            </p>
          </div>
          <Button
            style={{
              background: "linear-gradient(90deg, #007bff 0%, #00c6ff 100%)",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
            }}
            onClick={openNew}
          >
            <FaPlus className="me-2" /> Create Test
          </Button>
        </div>

        <Accordion alwaysOpen>
          {tests.map((test) => {
            const analytics = getTestAnalytics(test.id);
            return (
              <Accordion.Item key={test.id} eventKey={test.id}>
                <Accordion.Header>
                  <strong>{test.title}</strong>
                  <span className="ms-3 badge bg-info">
                    {analytics.total} Attempts, Avg {analytics.avgPercent}%
                  </span>
                </Accordion.Header>
                <Accordion.Body>
                  <div className="d-flex justify-content-end mb-3">
                    <Button
                      variant="outline-primary"
                      className="me-2"
                      onClick={() => openEdit(test)}
                    >
                      <FaEdit /> Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      onClick={() => deleteTest(test.id)}
                    >
                      <FaTrash /> Delete
                    </Button>
                  </div>

                  {test.questions.map((q) => (
                    <Card key={q.id} className="mb-3 shadow-sm border-0 rounded">
                      <Card.Body>
                        <div className="d-flex justify-content-between">
                          <Form.Control
                            value={q.text}
                            onChange={(e) =>
                              updateQuestionText(test.id, q.id, e.target.value)
                            }
                          />
                          <Button
                            variant="link"
                            className="text-danger"
                            onClick={() => removeQuestionFromTest(test.id, q.id)}
                          >
                            <FaTrash />
                          </Button>
                        </div>

                        <ListGroup className="mt-3">
                          {q.options.map((o) => (
                            <ListGroup.Item
                              key={o.id}
                              className="d-flex justify-content-between align-items-center"
                            >
                              <Form.Control
                                value={o.text}
                                onChange={(e) =>
                                  updateOptionText(
                                    test.id,
                                    q.id,
                                    o.id,
                                    e.target.value
                                  )
                                }
                              />
                              <div>
                                <Button
                                  size="sm"
                                  variant={
                                    q.correctOption === o.id
                                      ? "success"
                                      : "outline-success"
                                  }
                                  className="me-2"
                                  onClick={() =>
                                    setCorrectOption(test.id, q.id, o.id)
                                  }
                                >
                                  <FaCheck /> Correct
                                </Button>
                                <Button
                                  variant="link"
                                  className="text-danger"
                                  onClick={() =>
                                    removeOptionFromQuestion(
                                      test.id,
                                      q.id,
                                      o.id
                                    )
                                  }
                                >
                                  <FaTrash />
                                </Button>
                              </div>
                            </ListGroup.Item>
                          ))}
                        </ListGroup>

                        <div className="d-flex mt-3">
                          <Form.Control
                            placeholder="Add option..."
                            value={optionMap[q.id] || ""}
                            onChange={(e) =>
                              setOptionMap((prev) => ({
                                ...prev,
                                [q.id]: e.target.value,
                              }))
                            }
                          />
                          <Button
                            className="ms-2"
                            onClick={() => {
                              addOptionToQuestion(
                                test.id,
                                q.id,
                                optionMap[q.id]
                              );
                              setOptionMap((prev) => ({ ...prev, [q.id]: "" }));
                            }}
                          >
                            Add
                          </Button>
                        </div>
                      </Card.Body>
                    </Card>
                  ))}

                  <div className="d-flex mt-3">
                    <Form.Control
                      placeholder="Add new question..."
                      value={questionText}
                      onChange={(e) => setQuestionText(e.target.value)}
                    />
                    <Button
                      className="ms-2"
                      onClick={() => {
                        addQuestionToTest(test.id, questionText);
                        setQuestionText("");
                      }}
                    >
                      Add Question
                    </Button>
                  </div>
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      </Container>

      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editTest ? "Edit Test" : "Create New Test"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Test Title</Form.Label>
              <Form.Control
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Duration (minutes)</Form.Label>
              <Form.Control
                type="number"
                value={formData.duration / 60}
                onChange={(e) =>
                  setFormData({ ...formData, duration: e.target.value * 60 })
                }
              />
            </Form.Group>
            <Form.Check
              type="switch"
              label="Active"
              checked={formData.active}
              onChange={(e) =>
                setFormData({ ...formData, active: e.target.checked })
              }
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </motion.div>
  );
}
