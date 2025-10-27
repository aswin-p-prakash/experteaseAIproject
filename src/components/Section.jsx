import React from "react";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import FeatureCard from "./Featurecard";
import { useNavigate } from "react-router-dom";

// MUI Icons
import SmartToyIcon from "@mui/icons-material/SmartToy";
import BloodtypeIcon from "@mui/icons-material/Bloodtype";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";

const Section = () => {
  const navigate = useNavigate();

  return (
    <Container sx={{ py: 6 }}>
      <Grid container spacing={4}>
        {/* AI Health Chatbot */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{ mb: 4, cursor: "pointer" }}
          onClick={() => navigate("/chatbot")}
        >
          <FeatureCard
            icon={<SmartToyIcon color="primary" fontSize="large" />}
            title="AI Health Chatbot"
            description="Get personalized health advice and tips"
          />
        </Grid>

        {/* Blood Donation */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{ mb: 4, cursor: "pointer" }}
          onClick={() => navigate("/blood-donation")}
        >
          <FeatureCard
            icon={<BloodtypeIcon color="error" fontSize="large" />}
            title="Blood Donation Area"
            description="Quick donor matching & requests"
          />
        </Grid>

        {/* Smart Medicine Reminder */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{ mb: 4, cursor: "pointer" }}
          onClick={() => navigate("/prescription")}
        >
          <FeatureCard
            icon={<MedicalServicesIcon color="secondary" fontSize="large" />}
            title="Smart Medicine Reminder"
            description="Reads prescriptions & reminds you automatically"
          />
        </Grid>

        {/* Health Score */}
        <Grid
          item
          xs={12}
          sm={6}
          md={3}
          sx={{ mb: 4, cursor: "pointer" }}
          onClick={() => navigate("/health-score")}
        >
          <FeatureCard
            icon={<TrendingUpIcon color="success" fontSize="large" />}
            title="Health Score"
            description="Track your health progress and stay fit"
          />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Section;
