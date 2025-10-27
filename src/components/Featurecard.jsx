import React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <Card
      elevation={3}
      sx={{
        borderRadius: "16px",
        textAlign: "center",
        p: 2,
        height: "100%",
        transition: "transform 0.3s, box-shadow 0.3s",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: 6,
        },
      }}
    >
      <CardContent>
        {/* Icon in a circle background */}
        <Box
          sx={{
            fontSize: 40,
            mb: 2,
            width: 70,
            height: 70,
            borderRadius: "50%",
            backgroundColor: "#e3f2fd",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
          }}
        >
          {icon}
        </Box>

        {/* Title */}
        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
          {title}
        </Typography>

        {/* Description */}
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
