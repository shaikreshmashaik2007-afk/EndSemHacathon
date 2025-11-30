// src/components/UserResults.jsx
import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { useTests } from "../context/TestsContext";
import { Card } from "react-bootstrap";

export default function UserResults() {
  const { submissions, tests } = useTests();

  if (submissions.length === 0)
    return <p className="text-center text-muted">No results yet.</p>;

  const avgPercent =
    submissions.reduce((sum, s) => sum + s.percent, 0) / submissions.length;

  const COLORS = ["#42A5F5", "#FF7043", "#66BB6A", "#AB47BC"];

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={submissions.map((s) => ({
              name: tests.find((t) => t.id === s.testId)?.title || "Unknown",
              value: s.percent,
            }))}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={120}
            label={({ name, value }) => `${name} (${value}%)`}
          >
            {submissions.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      <Card className="p-3 mt-3">
        <h6 className="fw-bold mb-3">Overall Average: {avgPercent.toFixed(1)}%</h6>
        {submissions.map((s) => (
          <div
            key={s.id}
            className="d-flex justify-content-between align-items-center border-bottom py-2"
          >
            <span>{tests.find((t) => t.id === s.testId)?.title}</span>
            <span
              className={`fw-bold ${
                s.percent >= 50 ? "text-success" : "text-danger"
              }`}
            >
              {s.percent}%
            </span>
          </div>
        ))}
      </Card>
    </div>
  );
}
