import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const data = [
  { quiz: "Quiz 1", score: 40 },
  { quiz: "Quiz 2", score: 60 },
  { quiz: "Quiz 3", score: 80 },
  { quiz: "Quiz 4", score: 90 },
];

const DashBoardPage = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-card">
        <h1 className="title">📊 Progress Dashboard</h1>

        <div className="chart-box">
          <ResponsiveContainer width="100%" height={280}>
            {/* KEY FIX: margin adjusted to prevent overflow */}
            <LineChart
              data={data}
              margin={{ top: 10, right: 0, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quiz" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashBoardPage;