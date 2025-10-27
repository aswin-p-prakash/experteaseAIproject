import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="transparent" elevation={0}>
        <Toolbar>
          {/* Mobile Menu Icon */}
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2, display: { xs: "flex", md: "none" } }}
          >
            <MenuIcon />
          </IconButton>

          {/* Brand Name */}
          <Typography
            variant="h6"
            sx={{
              fontWeight: "bold",
              color: "#1976d2",
              flexGrow: { xs: 1, md: 0 },
              cursor: "pointer",
            }}
            onClick={() => navigate("/l")}
          >
            Expertease
          </Typography>

          {/* Navigation Links */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "center",
              gap: 3,
            }}
          >
            <Button color="inherit" onClick={() => navigate("/l")}>
              Home
            </Button>
            <Button color="inherit" onClick={() => navigate("/chatbot")}>
              AI Health Chatbot
            </Button>
            <Button color="inherit">Blood Module</Button>
            <Button color="inherit">About</Button>
          </Box>

          {/* Login / Signup Button */}
          <Button
            variant="contained"
            color="error"
            sx={{ borderRadius: "20px", textTransform: "none" }}
            onClick={() => navigate("/")}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;
