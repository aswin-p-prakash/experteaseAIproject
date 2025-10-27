import React, { useContext } from "react";
import { Box } from "@mui/material";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import ChatLoader from "./ChatLoader";
import { ChatContext } from "../../context/ChatContext";

const ChatBox = () => {
  const { messages, isLoading } = useContext(ChatContext);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "70vh" }}>
      <Box sx={{ flexGrow: 1, p: 2, overflowY: "auto", bgcolor: "#F9FAFB" }}>
        {messages.map((msg, i) => (
          <ChatMessage key={i} sender={msg.sender} text={msg.text} />
        ))}
        {isLoading && <ChatLoader />}
      </Box>
      <ChatInput />
    </Box>
  );
};

export default ChatBox;
