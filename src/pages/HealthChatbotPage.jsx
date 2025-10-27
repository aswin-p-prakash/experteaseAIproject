import React from "react";
import { Container, Box, Typography } from "@mui/material";
import ChatBox from "../components/Chat/ChatBox";

const HealthChatbotPage = () => {
  return (
    <Container maxWidth="md" sx={{ mt: 6 }}>
      <Typography variant="h4" fontWeight="bold" align="center" sx={{ mb: 3 }}>
        🤖 AI Health Chatbot
      </Typography>
      <Box sx={{ boxShadow: 3, borderRadius: 3, overflow: "hidden", bgcolor: "white" }}>
        <ChatBox />
      </Box>
    </Container>
  );
};

export default HealthChatbotPage;
