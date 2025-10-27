import React from "react";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import { motion } from "framer-motion";
import { useScore } from "./ScoreContext";

// Helper to get color based on score
const getScoreColor = (score) => {
  if (score > 75) return "success"; // green
  if (score > 40) return "warning"; // yellow
  return "error"; // red
};

// Helper for motivational text
const getMotivationalQuote = (score) => {
  if (score > 75) return "Excellent! You're doing great!";
  if (score > 40) return "Good job! Keep pushing!";
  return "You can do it! Complete more tasks to raise your score.";
};

const ScoreDashboard = () => {
  const { score } = useScore();
  const scoreColor = getScoreColor(score);
  const quote = getMotivationalQuote(score);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <Paper
        sx={{
          p: 4,
          mt: 3,
          borderRadius: 4,
          boxShadow: 6,
          textAlign: "center",
          background: "linear-gradient(135deg, #fafafa, #ffffff)",
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ fontWeight: "500" }}>
          Your Current Health Score
        </Typography>

        <Box sx={{ position: "relative", display: "inline-flex", my: 3 }}>
          <CircularProgress
            variant="determinate"
            value={score}
            size={120} // Increased size
            thickness={4} // Thicker ring
            color={scoreColor}
            sx={{
              backgroundColor: "#f0f0f0",
              borderRadius: "50%",
            }}
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: "absolute",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <motion.div
              key={score}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Typography
                variant="h3"
                component="div"
                color={`${scoreColor}.main`} // e.g., "success.main"
                sx={{ fontWeight: "bold" }}
              >
                {score}
              </Typography>
            </motion.div>
          </Box>
        </Box>

        <Typography variant="h6" sx={{ mt: 2, color: "text.secondary" }}>
          {quote}
        </Typography>
      </Paper>
    </motion.div>
  );
};

export default ScoreDashboard;