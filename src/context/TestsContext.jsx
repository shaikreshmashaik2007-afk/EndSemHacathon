// src/context/TestsContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";

const TestsContext = createContext();

export function TestsProvider({ children }) {
  const [tests, setTests] = useState(() => {
    const stored = localStorage.getItem("testsData");
    return stored ? JSON.parse(stored) : [];
  });

  const [submissions, setSubmissions] = useState(() => {
    const stored = localStorage.getItem("submissions");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("testsData", JSON.stringify(tests));
  }, [tests]);

  useEffect(() => {
    localStorage.setItem("submissions", JSON.stringify(submissions));
  }, [submissions]);

  // Test CRUD
  const addTest = (test) => {
    const newTest = {
      id: uuidv4(),
      title: test.title || "Untitled Test",
      duration: test.duration || 300,
      active: test.active ?? true,
      questions: [],
      createdAt: new Date().toISOString(),
    };
    setTests((prev) => [...prev, newTest]);
  };

  const updateTest = (id, updatedTest) => {
    setTests((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTest } : t))
    );
  };

  const deleteTest = (id) => {
    setTests((prev) => prev.filter((t) => t.id !== id));
    setSubmissions((prev) => prev.filter((s) => s.testId !== id));
  };

  // Question and Option CRUD
  const addQuestionToTest = (testId, questionText) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: [
                ...test.questions,
                {
                  id: uuidv4(),
                  text: questionText,
                  options: [],
                  correctOption: null,
                },
              ],
            }
          : test
      )
    );
  };

  const updateQuestionText = (testId, questionId, newText) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.map((q) =>
                q.id === questionId ? { ...q, text: newText } : q
              ),
            }
          : test
      )
    );
  };

  const removeQuestionFromTest = (testId, questionId) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.filter((q) => q.id !== questionId),
            }
          : test
      )
    );
  };

  const addOptionToQuestion = (testId, questionId, optionText) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.map((q) =>
                q.id === questionId
                  ? {
                      ...q,
                      options: [...q.options, { id: uuidv4(), text: optionText }],
                    }
                  : q
              ),
            }
          : test
      )
    );
  };

  const updateOptionText = (testId, questionId, optionId, newText) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.map((q) =>
                q.id === questionId
                  ? {
                      ...q,
                      options: q.options.map((o) =>
                        o.id === optionId ? { ...o, text: newText } : o
                      ),
                    }
                  : q
              ),
            }
          : test
      )
    );
  };

  const removeOptionFromQuestion = (testId, questionId, optionId) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.map((q) =>
                q.id === questionId
                  ? {
                      ...q,
                      options: q.options.filter((o) => o.id !== optionId),
                    }
                  : q
              ),
            }
          : test
      )
    );
  };

  const setCorrectOption = (testId, questionId, optionId) => {
    setTests((prev) =>
      prev.map((test) =>
        test.id === testId
          ? {
              ...test,
              questions: test.questions.map((q) =>
                q.id === questionId ? { ...q, correctOption: optionId } : q
              ),
            }
          : test
      )
    );
  };

  // Submissions & Analytics
  const submitAssessment = (testId, answers = {}) => {
    const test = tests.find((t) => t.id === testId);
    if (!test) return;

    let score = 0;
    test.questions.forEach((q) => {
      if (answers[q.id] === q.correctOption) score++;
    });

    const result = {
      id: uuidv4(),
      testId,
      score,
      total: test.questions.length,
      percent: Math.round((score / test.questions.length) * 100),
      date: new Date().toLocaleString(),
    };

    setSubmissions((prev) => [...prev, result]);
    return result;
  };

  const getTestAnalytics = (testId) => {
    const related = submissions.filter((s) => s.testId === testId);
    if (!related.length) return { avgPercent: 0, total: 0 };
    const avgPercent =
      related.reduce((acc, s) => acc + s.percent, 0) / related.length;
    return { avgPercent: Math.round(avgPercent), total: related.length };
  };

  return (
    <TestsContext.Provider
      value={{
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
        submitAssessment,
        getTestAnalytics,
        submissions,
      }}
    >
      {children}
    </TestsContext.Provider>
  );
}

export const useTests = () => useContext(TestsContext);
