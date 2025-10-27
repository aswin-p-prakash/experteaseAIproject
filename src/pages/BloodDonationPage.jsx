import React from "react";
import { Container, Grid, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import FeatureCard from "../components/Featurecard"; // Make sure path is correct

// MUI Icons
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteIcon from "@mui/icons-material/Favorite";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import BusinessIcon from "@mui/icons-material/Business";

const BloodDonationPage = () => {
  const navigate = useNavigate();

  const loginOptions = [
    { title: "User Login", icon: <AccountCircleIcon fontSize="large" color="primary" />, path: "/user-login" },
   { title: "Blood Bank Login", icon: <FavoriteIcon fontSize="large" color="error" />, path: "/bloodbank-dashboard" },
    { title: "Hospital Login", icon: <LocalHospitalIcon fontSize="large" color="success" />, path: "/hospital-login" },
    { title: "Organization Login", icon: <BusinessIcon fontSize="large" color="secondary" />, path: "/org-login" },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        py: 8,
        background: "linear-gradient(135deg, #ffebee 0%, #f3e5f5 100%)",
      }}
    >
      <Container>
        {/* Heading */}
        <Typography
          variant="h3"
          align="center"
          sx={{
            fontWeight: "bold",
            mb: 6,
            background: "linear-gradient(90deg, #e53935, #d81b60, #8e24aa)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textTransform: "uppercase",
            letterSpacing: 2,
          }}
        >
          Smart Blood Donation
        </Typography>

        {/* Grid of login cards */}
        <Grid container spacing={4}>
          {loginOptions.map((item, index) => (
            <Grid
              key={index}
              size={{ xs: 12, sm: 6, md: 3 }}
              sx={{ mb: 4, cursor: "pointer" }}
              onClick={() => navigate(item.path)}
            >
              <FeatureCard
                icon={item.icon}
                title={item.title}
                description={`Click here to login as ${item.title.split(" ")[0]}`}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default BloodDonationPage;
