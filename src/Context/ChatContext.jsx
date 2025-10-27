import React, { createContext, useState } from "react";
import { getBotResponse } from "../services/chatbotService";

export const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (text) => {
    const userMsg = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    const botReply = await getBotResponse(text);
    setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    setIsLoading(false);
  };

  return (
    <ChatContext.Provider value={{ messages, isLoading, sendMessage }}>
      {children}
    </ChatContext.Provider>
  );
};
