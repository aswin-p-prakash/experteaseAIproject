import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Typography,
} from "@mui/material";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

const Leaderboard = () => {
  const leaders = [
    { name: "Aswin", score: 95 },
    { name: "Niranjan", score: 88 },
    { name: "Rohith", score: 81 },
  ];

  const getAvatarColor = (index) => {
    if (index === 0) return { bgcolor: "#FFD700" }; // Gold
    if (index === 1) return { bgcolor: "#C0C0C0" }; // Silver
    if (index === 2) return { bgcolor: "#CD7F32" }; // Bronze
    return {};
  };

  return (
    <Card sx={{ mb: 3, borderRadius: 3, boxShadow: 4 }}>
      <CardHeader
        avatar={<EmojiEventsOutlinedIcon color="primary" />}
        title="🏆 Leaderboard"
        titleTypographyProps={{ variant: "h6" }}
      />
      <CardContent>
        <List>
          {leaders.map((leader, index) => (
            <ListItem key={index}>
              <ListItemAvatar>
                <Avatar sx={getAvatarColor(index)}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{index + 1}</Typography>
                </Avatar>
              </ListItemAvatar>
              <ListItemText
                primary={leader.name}
                secondary={`Score: ${leader.score}`}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default Leaderboard;