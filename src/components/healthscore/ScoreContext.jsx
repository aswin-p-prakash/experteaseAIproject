import React, { createContext, useContext, useState } from "react";

const ScoreContext = createContext();

export const ScoreProvider = ({ children }) => {
  const [score, setScore] = useState(70);

  // Snackbar State
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // 'success', 'error', 'warning', 'info'
  });

  const increaseScore = (points) => {
    setScore((prev) => Math.min(prev + points, 100));
  };

  const decreaseScore = (points) => {
    setScore((prev) => Math.max(prev - points, 0));
  };

  // Snackbar controller
  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  return (
    <ScoreContext.Provider
      value={{
        score,
        increaseScore,
        decreaseScore,
        showSnackbar,
        closeSnackbar,
        snackbar,
      }}
    >
      {children}
    </ScoreContext.Provider>
  );
};

export const useScore = () => useContext(ScoreContext);