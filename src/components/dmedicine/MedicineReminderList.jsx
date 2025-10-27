import React, { useEffect, useState } from "react";
import { Grid, Typography, Box, Button } from "@mui/material";
import ReminderCard from "./ReminderCard";
import { loadReminders, saveReminders } from "../../utils/reminderHelper";

const MedicineReminderList = ({ initialMedicines = [] }) => {
  // internal state: array of { name, times: [] }
  const [medicines, setMedicines] = useState(() => loadReminders() || []);

  // merge newly extracted initialMedicines into state (only once)
  useEffect(() => {
    if (!initialMedicines || initialMedicines.length === 0) return;
    // convert strings to objects, avoid duplicates
    const extractedObjects = initialMedicines.map((m) => (typeof m === "string" ? { name: m, times: [] } : m));
    setMedicines((prev) => {
      const existingNames = new Set(prev.map((p) => p.name));
      const merged = [...prev, ...extractedObjects.filter((e) => !existingNames.has(e.name))];
      saveReminders(merged);
      return merged;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMedicines]);

  useEffect(() => {
    saveReminders(medicines);
  }, [medicines]);

  const handleUpdate = (index, data) => {
    setMedicines((prev) => {
      const copy = [...prev];
      copy[index] = data;
      saveReminders(copy);
      return copy;
    });
  };

  const handleDelete = (index) => {
    setMedicines((prev) => {
      const copy = prev.filter((_, i) => i !== index);
      saveReminders(copy);
      return copy;
    });
  };

  const handleAddManual = () => {
    const name = prompt("New medicine name");
    if (!name) return;
    setMedicines((prev) => {
      const copy = [...prev, { name, times: [] }];
      saveReminders(copy);
      return copy;
    });
  };

  return (
    <Box sx={{ mt: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography variant="h6">Your medicine reminders</Typography>
        <Button variant="outlined" onClick={handleAddManual}>
          Add Medicine
        </Button>
      </Box>

      <Grid container spacing={3}>
        {medicines.length === 0 ? (
          <Typography variant="body2" color="text.secondary">No reminders. Upload a prescription or add medicines manually.</Typography>
        ) : (
          medicines.map((med, idx) => (
            <Grid key={idx} size={{ xs: 12, sm: 6, md: 4 }}>
              <ReminderCard medicine={med} index={idx} onUpdate={handleUpdate} onDelete={handleDelete} />
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default MedicineReminderList;
 