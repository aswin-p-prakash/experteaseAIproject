import React, { useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { mockExtractMedicines } from "../../utils/ocrHelper";

const PrescriptionUpload = ({ onExtracted }) => {
  const [file, setFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleExtract = async () => {
    if (!file) return alert("Please upload a prescription first!");
    setIsExtracting(true);
    try {
      const extracted = await mockExtractMedicines(file);
      onExtracted(extracted);
    } catch (err) {
      console.error(err);
      alert("Failed to extract. Try a clearer image.");
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <Box
      sx={{
        p: 4,
        border: "2px dashed #90CAF9",
        borderRadius: 3,
        textAlign: "center",
        backgroundColor: "#F3F8FF",
      }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>
        Upload doctor's prescription (image or PDF)
      </Typography>

      <input type="file" accept="image/*,.pdf" onChange={handleFileChange} />

      <Box mt={3}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<CloudUploadIcon />}
          onClick={handleExtract}
          disabled={!file || isExtracting}
        >
          {isExtracting ? "Extracting..." : "Extract Medicines"}
        </Button>
      </Box>

      {file && (
        <Typography variant="body2" sx={{ mt: 2, color: "gray" }}>
          Selected: {file.name}
        </Typography>
      )}
    </Box>
  );
};

export default PrescriptionUpload;
