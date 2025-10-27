import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  Box,
} from "@mui/material";
import { motion } from "framer-motion";
import { useScore } from "./ScoreContext";
import QuizOutlinedIcon from "@mui/icons-material/QuizOutlined";

const HealthQuiz = () => {
  const { increaseScore, showSnackbar } = useScore();
  const questions = [
    { q: "How many hours of sleep are recommended per day?", a: "7-9 Hours" },
    { q: "Is walking 30 mins daily good for heart health?", a: "Yes, it is!" },
  ];

  const [current, setCurrent] = useState(0);
  const [answered, setAnswered] = useState(false);

  const handleAnswer = () => {
    setAnswered(true);
    increaseScore(5);
    showSnackbar(`Correct: ${questions[current].a} (+5 Points)`, "info");
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % questions.length); // Loop back
    setAnswered(false);
  };

  return (
    <motion.div whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
      <Card sx={{ borderRadius: 3, boxShadow: 4, mt: 3 }}>
        <CardHeader
          avatar={<QuizOutlinedIcon color="primary" />}
          title="🧠 Health Knowledge Quiz"
          titleTypographyProps={{ variant: "h6" }}
        />
        <CardContent>
          <Typography variant="body1" sx={{ minHeight: "4.5em" }}>
            {questions[current].q}
          </Typography>

          <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
            <Button
              variant="outlined"
              onClick={handleAnswer}
              disabled={answered}
            >
              Show Answer
            </Button>

            <Button variant="contained" onClick={handleNext}>
              Next Question
            </Button>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default HealthQuiz;