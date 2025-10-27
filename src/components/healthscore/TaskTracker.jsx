import React, { useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
} from "@mui/material";
import { motion } from "framer-motion";
import { useScore } from "./ScoreContext";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import FitnessCenterIcon from "@mui/icons-material/FitnessCenter";
import LocalDiningIcon from "@mui/icons-material/LocalDining";
import SelfImprovementIcon from "@mui/icons-material/SelfImprovement";

// Task configuration
const initialTasks = [
  { id: "exercise", label: "30 min workout", points: 5, checked: false, icon: <FitnessCenterIcon /> },
  { id: "diet", label: "Eat 5 servings of fruit/veg", points: 5, checked: false, icon: <LocalDiningIcon /> },
  { id: "meditation", label: "10 min meditation", points: 5, checked: false, icon: <SelfImprovementIcon /> },
];

const TaskTracker = () => {
  const { increaseScore, decreaseScore } = useScore();
  const [tasks, setTasks] = useState(initialTasks);

  const toggleTask = (id) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === id) {
          // Toggle check state and update score
          if (!task.checked) {
            increaseScore(task.points);
          } else {
            decreaseScore(task.points);
          }
          return { ...task, checked: !task.checked };
        }
        return task;
      })
    );
  };

  return (
    <motion.div whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
      <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
        <CardHeader
          avatar={<CheckCircleOutlineIcon color="primary" />}
          title="🎯 Daily Health Tasks"
          titleTypographyProps={{ variant: "h6" }}
        />
        <CardContent sx={{ pt: 0 }}>
          <List>
            {tasks.map((task) => (
              <ListItem key={task.id} disablePadding>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={task.checked}
                      onChange={() => toggleTask(task.id)}
                      icon={task.icon}
                      checkedIcon={React.cloneElement(task.icon, { color: "success" })}
                    />
                  }
                  label={task.label}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TaskTracker;