import React from "react";
import { Card } from "react-bootstrap";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function ResultCard() {
  const data = [
    { name: "Technical", value: 40 },
    { name: "Creative", value: 30 },
    { name: "Analytical", value: 20 },
    { name: "Leadership", value: 10 },
  ];
  const COLORS = ["#007BFF", "#00B4D8", "#FFBB28", "#FF6B6B"];

  return (
    <Card className="p-3 result-card">
      <h5 className="mb-3">Skill Distribution</h5>
      <div style={{ width: "100%", height: 220 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} dataKey="value" outerRadius={80}>
              {data.map((entry, index) => <Cell key={index} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="text-muted mt-2">Based on your assessment, you show strengths in technical and creative areas.</p>
    </Card>
  );
}
