import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  Checkbox,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Stack,
} from "@mui/material";
import {
  Bloodtype as BloodtypeIcon,
  ErrorOutline as ErrorOutlineIcon,
  ExpandMore as ExpandMoreIcon,
} from "@mui/icons-material";

const BloodBankDashboard = () => {
  const [stock, setStock] = useState({
    "O+": 10,
    "B+": 8,
    "O-": 5,
  });

  const [donors, setDonors] = useState([
    { name: "John Doe", donated: false },
    { name: "Jane Smith", donated: true },
    { name: "Robert Brown", donated: false },
  ]);

  const [requests, setRequests] = useState([
    { item: "O+ Needed", timer: "2h", status: "Pending" },
    { item: "B+ Needed", timer: "5h", status: "Pending" },
  ]);

  const handleStockChange = (type, value) => {
    setStock((prev) => ({ ...prev, [type]: Number(value) }));
  };

  const handleDonorToggle = (index) => {
    setDonors((prev) => {
      const newDonors = [...prev];
      newDonors[index].donated = !newDonors[index].donated;
      return newDonors;
    });
  };

  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
        <Stack direction="row" alignItems="center" spacing={2}>
          <BloodtypeIcon color="error" fontSize="large" />
          <Typography variant="h4" fontWeight="bold">
            Blood Bank Login
          </Typography>
        </Stack>
        <Paper sx={{ p: 2 }}>
          <Typography variant="subtitle1">Name: Admin</Typography>
          <Typography variant="subtitle2">ID: BB001</Typography>
        </Paper>
      </Stack>

      <Grid container spacing={4}>
        {/* Left Column */}
        <Grid item xs={12} md={7} spacing={2}>
          <Stack spacing={3}>
            {/* Stock Card */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Stock
                </Typography>
                {Object.keys(stock).map((type) => (
                  <Stack key={type} direction="row" spacing={2} alignItems="center" mb={1}>
                    <Typography>{type}:</Typography>
                    <TextField
                      type="number"
                      size="small"
                      value={stock[type]}
                      onChange={(e) => handleStockChange(type, e.target.value)}
                    />
                  </Stack>
                ))}
              </CardContent>
            </Card>

            {/* Predict Demand Card */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Predict Demand
                </Typography>
                <Stack direction="row" spacing={2} mb={2}>
                  <TextField label="Month" size="small" />
                  <TextField label="Blood Type" size="small" />
                  <Button variant="contained" color="primary">
                    Predict
                  </Button>
                </Stack>
              </CardContent>
            </Card>

            {/* Any Request Card */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Any Request
                </Typography>
                <List>
                  {requests.map((req, index) => (
                    <ListItem key={index} secondaryAction={
                      <Stack direction="row" spacing={1}>
                        <Button size="small" variant="outlined">Timer: {req.timer}</Button>
                        <Button size="small" variant="outlined">Update Status</Button>
                        <Button size="small" variant="contained">Done</Button>
                      </Stack>
                    }>
                      <ListItemText primary={req.item} secondary={`Status: ${req.status}`} />
                    </ListItem>
                  ))}
                </List>
                <Button variant="contained" sx={{ mt: 1 }}>Add Request</Button>
              </CardContent>
            </Card>

            {/* Voluntary Donation Card */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Voluntary Donation
                </Typography>
                <List sx={{ maxHeight: 200, overflow: "auto" }}>
                  {donors.map((donor, index) => (
                    <ListItem key={index} secondaryAction={
                      <Checkbox
                        checked={donor.donated}
                        onChange={() => handleDonorToggle(index)}
                      />
                    }>
                      <ListItemText primary={donor.name} />
                    </ListItem>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} md={5}>
          <Stack spacing={3}>
            {/* SDS Card */}
            <Card sx={{ bgcolor: "#ffebee" }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center">
                  <ErrorOutlineIcon color="error" />
                  <Typography variant="h6" color="error">
                    Emergency notification at shortage!
                  </Typography>
                </Stack>
              </CardContent>
            </Card>

            {/* History Card */}
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  History
                </Typography>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Collection</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      O+: 20 collected, B+: 15 collected, O-: 10 collected
                    </Typography>
                  </AccordionDetails>
                </Accordion>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>Distribution</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography>
                      O+: 12 distributed, B+: 10 distributed, O-: 5 distributed
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
};

export default BloodBankDashboard;
