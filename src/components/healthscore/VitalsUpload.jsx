import React from "react";
import { Card, CardContent, CardHeader, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useScore } from "./ScoreContext";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";

const VitalsUpload = () => {
  const { increaseScore, showSnackbar } = useScore();

  const handleUpload = () => {
    // Simulate upload
    increaseScore(10);
    showSnackbar("Vitals uploaded successfully! ✅ +10 Score Added", "success");
  };

  return (
    <motion.div whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}>
      <Card sx={{ borderRadius: 3, boxShadow: 4 }}>
        <CardHeader
          avatar={<CloudUploadOutlinedIcon color="primary" />}
          title="📈 Upload Health Vitals"
          titleTypographyProps={{ variant: "h6" }}
        />
        <CardContent>
          <Button
            variant="contained"
            color="primary"
            component="label"
            startIcon={<CloudUploadOutlinedIcon />}
          >
            Upload Report
            <input type="file" hidden onChange={handleUpload} />
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default VitalsUpload;