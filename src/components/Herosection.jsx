import React from "react";
import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Herosection = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ py: 8, backgroundColor: "#fff" }}>
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          {/* Left Content */}
          <Grid item xs={12} md={6}>
            <Typography
              variant="h3"
              sx={{ fontWeight: "bold", mb: 2 }}
              gutterBottom
            >
              Your AI Health Companion <br /> & Smart Blood Network
            </Typography>

            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Personalized wellness advice, instant blood donor matching, and
              gamified health engagement.
            </Typography>

            {/* Buttons */}
            <Box sx={{ display: "flex", gap: 2 }}>
              <Button
                variant="contained"
                color="primary"
                sx={{ px: 3, py: 1.2, borderRadius: "8px" }}
                onClick={() => navigate("/signup")}
              >
                Start Wellness Check
              </Button>
              <Button
                variant="contained"
                color="success"
                sx={{ px: 3, py: 1.2, borderRadius: "8px" }}
                onClick={() => navigate("/signup")}
              >
                Find Blood Donor
              </Button>
            </Box>
          </Grid>

          {/* Right Illustration */}
          <Grid item xs={10} md={6} sx={{ textAlign: "center" }}>
            <img
              src="https://media.licdn.com/dms/image/v2/D4E12AQE6lUK7MBzjJQ/article-cover_image-shrink_600_2000/B4EZikRY8rGcAU-/0/1755102679557?e=2147483647&v=beta&t=pC_dycT-6ILQ7piMlVGXmac8bHgQSULnlui5JGsTyYQ"
              alt="AI Health Assistant"
              style={{ maxWidth: "450px", height: "215px", borderRadius: "40px" }}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Herosection;

