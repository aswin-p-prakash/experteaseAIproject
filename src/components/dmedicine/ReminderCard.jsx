import React, { useState, useEffect } from "react";
import { Card, CardContent, Typography, Button, TextField, Box } from "@mui/material";
import AlarmIcon from "@mui/icons-material/Alarm";
import DeleteIcon from "@mui/icons-material/Delete";
import { scheduleNotification } from "../../utils/reminderHelper";

const ReminderCard = ({ medicine, index, onUpdate, onDelete }) => {
  // medicine may be an object { name, times: ["08:00"] } or a string
  const name = typeof medicine === "string" ? medicine : medicine.name;
  const initialTimes = typeof medicine === "string" ? [] : medicine.times || [];

  const [timeInput, setTimeInput] = useState("");
  const [times, setTimes] = useState(initialTimes);

  useEffect(() => {
    onUpdate(index, { name, times });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [times]);

  const handleAddTime = () => {
    if (!timeInput) return;
    if (times.includes(timeInput)) return setTimeInput("");
    const updated = [...times, timeInput].sort();
    setTimes(updated);
    setTimeInput("");
    // schedule a browser notification (best-effort)
    scheduleNotification(name, timeInput);
    alert(`Reminder set for ${name} at ${timeInput}`);
  };

  const handleRemoveTime = (t) => {
    const updated = times.filter((x) => x !== t);
    setTimes(updated);
  };

  return (
    <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        <Typography variant="h6" sx={{ mb: 1 }}>
          💊 {name}
        </Typography>

        <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1 }}>
          <TextField
            label="Reminder time"
            type="time"
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            sx={{ flex: 1 }}
            InputLabelProps={{ shrink: true }}
          />
          <Button variant="contained" color="success" startIcon={<AlarmIcon />} onClick={handleAddTime}>
            Add
          </Button>
        </Box>

        {times.length > 0 ? (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1, mt: 1 }}>
            {times.map((t) => (
              <Box key={t} sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography>{t}</Typography>
                <Box>
                  <Button size="small" color="error" onClick={() => handleRemoveTime(t)} startIcon={<DeleteIcon />}>
                    Remove
                  </Button>
                </Box>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            No reminders yet.
          </Typography>
        )}

        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <Button color="error" onClick={() => onDelete(index)}>
            Delete Medicine
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ReminderCard;
