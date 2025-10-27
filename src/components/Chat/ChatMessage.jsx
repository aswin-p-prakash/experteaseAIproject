import React from "react";
import { Box, Typography } from "@mui/material";

const ChatMessage = ({ sender, text }) => {
  const isUser = sender === "user";
  return (
    <Box sx={{ display: "flex", justifyContent: isUser ? "flex-end" : "flex-start", mb: 2 }}>
      <Typography
        sx={{
          px: 2,
          py: 1,
          borderRadius: 2,
          maxWidth: "75%",
          bgcolor: isUser ? "#4F46E5" : "#E5E7EB",
          color: isUser ? "white" : "black",
        }}
      >
        {text}
      </Typography>
    </Box>
  );
};

export default ChatMessage;
