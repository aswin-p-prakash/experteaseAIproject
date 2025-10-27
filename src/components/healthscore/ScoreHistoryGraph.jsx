import React from "react";
import { Card, CardHeader, CardContent, Box, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import TimelineIcon from "@mui/icons-material/Timeline";

// Mock data for the graph
const data = [
  { day: "Mon", score: 65 },
  { day: "Tue", score: 68 },
  { day: "Wed", score: 75 },
  { day: "Thu", score: 72 },
  { day: "Fri", score: 78 },
  { day: "Sat", score: 85 },
  { day: "Sun", score: 82 },
];

const ScoreHistoryGraph = () => {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 4, mb: 3 }}>
      <CardHeader
        avatar={<TimelineIcon color="primary" />}
        title="📈 Your 7-Day Score Trend"
        titleTypographyProps={{ variant: "h6" }}
      />
      <CardContent>
        <Box sx={{ height: 250, width: "100%" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{
                top: 5,
                right: 20, // Give space for labels
                left: -20, // Pull Y-axis labels closer
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} />
              <YAxis
                domain={[50, 100]} // Set Y-axis range
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#ffffff",
                  borderRadius: "8px",
                  borderColor: "#e0e0e0",
                }}
                labelStyle={{ color: "#333", fontWeight: "bold" }}
              />
              <Line
                type="monotone" // Smooth curve
                dataKey="score"
                stroke="#e53935" // Your theme's red color
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ScoreHistoryGraph;