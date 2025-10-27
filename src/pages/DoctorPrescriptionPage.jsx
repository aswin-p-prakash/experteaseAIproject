import React, { useState } from "react";
import { Box, Container, Typography } from "@mui/material";
import PrescriptionUpload from "../components/dmedicine/PrescriptionUpload";
import MedicineReminderList from "../components/dmedicine/MedicineReminderList";

const DoctorPrescriptionPage = () => {
  const [extracted, setExtracted] = useState([]);

  const handleExtracted = (arr) => {
    // arr is array of strings like ["Paracetamol 500mg", ...]
    setExtracted(arr);
  };

  return (
    <Box sx={{ minHeight: "100vh", py: 6, background: "linear-gradient(135deg, #E3F2FD, #E8EAF6)" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", mb: 4, color: "#1E88E5" }}>
          Smart Prescription Reader & Medicine Reminder
        </Typography>

        <PrescriptionUpload onExtracted={handleExtracted} />

        <MedicineReminderList initialMedicines={extracted} />
      </Container>
    </Box>
  );
};

export default DoctorPrescriptionPage;
