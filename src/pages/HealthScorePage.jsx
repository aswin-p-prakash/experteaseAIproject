import React from "react";
import {
  Container,
  Typography,
  Grid,
  Snackbar,
  Alert,
  GlobalStyles, // <-- Import GlobalStyles
} from "@mui/material";
import { motion } from "framer-motion";
import ScoreDashboard from "../components/healthscore/ScoreDashboard";
import Leaderboard from "../components/healthscore/Leaderboard";
import VitalsUpload from "../components/healthscore/VitalsUpload";
import HealthQuiz from "../components/healthscore/HealthQuiz";
import TaskTracker from "../components/healthscore/TaskTracker";
import ScoreHistoryGraph from "../components/healthscore/ScoreHistoryGraph"; // <-- Import Graph
import { ScoreProvider, useScore } from "../components/healthscore/ScoreContext";

// Inner component to access context for Snackbar
const HealthDashboard = () => {
  const { snackbar, closeSnackbar } = useScore();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <>
      {/* ===== ATTRACTIVE BACKGROUND ===== */}
      <GlobalStyles
        styles={{
          body: {
            background: "linear-gradient(170deg, #fff1f1 0%, #f8f9ff 100%)",
            minHeight: "100vh",
          },
        }}
      />
      {/* ================================== */}

      <Container sx={{ py: 6 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant="h3"
            align="center"
            gutterBottom
            sx={{
              fontWeight: "bold",
              color: "#e53935",
            }}
          >
            🩺 Smart Health Score Dashboard
          </Typography>
        </motion.div>

        <ScoreDashboard />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <Grid container spacing={4} sx={{ mt: 4 }}>
            <Grid item xs={12} md={6}>
              <motion.div variants={itemVariants}>
                <TaskTracker />
              </motion.div>
              <motion.div variants={itemVariants} style={{ marginTop: "24px" }}>
                <VitalsUpload />
              </motion.div>
            </Grid>

            {/* --- RIGHT SIDE --- */}
            <Grid item xs={12} md={6}>
              {/* ===== NEW GRAPH COMPONENT ===== */}
              <motion.div variants={itemVariants}>
                <ScoreHistoryGraph />
              </motion.div>
              {/* ================================= */}
              <motion.div variants={itemVariants}>
                <Leaderboard />
              </motion.div>
              <motion.div variants={itemVariants} style={{ marginTop: "24px" }}>
                <HealthQuiz />
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>

        {/* Global Snackbar Notification */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={closeSnackbar}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={closeSnackbar}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Container>
    </>
  );
};

// Main Page component wraps the provider
const HealthScorePage = () => {
  return (
    <ScoreProvider>
      <HealthDashboard />
    </ScoreProvider>
  );
};

export default HealthScorePage;