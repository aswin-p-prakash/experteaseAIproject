import React from "react";
import { Box, CircularProgress } from "@mui/material";

const ChatLoader = () => (
  <Box sx={{ display: "flex", alignItems: "center", pl: 1 }}>
    <CircularProgress size={20} sx={{ color: "#4F46E5" }} />
  </Box>
);

export default ChatLoader;
