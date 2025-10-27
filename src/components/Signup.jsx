import React, { useState } from "react";
import { TextField, Button, MenuItem, Box, Typography, Link, CircularProgress } from "@mui/material";
import { Favorite, Mail, Lock, Person } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

// Mock API function (simulates backend)
const signup = (form) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: { token: "mock-signup-token-45678" } }), 1000);
  });
};

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "donor" });
  const [msg, setMsg] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const primaryColor = "#4F46E5";

  // Update form state
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Handle signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setMsg(null);
    setIsLoading(true);

    try {
      const res = await signup(form); // mock API call
      localStorage.setItem("token", res.data.token);
      setMsg("Signup successful! Redirecting...");
      
      // Navigate to dashboard or another page after 1 second
      setTimeout(() => navigate("/l"), 1000);
    } catch (error) {
      setMsg("Signup failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 400, mx: "auto", mt: 8, p: 4, borderRadius: 3, boxShadow: 3, bgcolor: "white" }}>
      
      {/* Header */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1, color: primaryColor }}>
        <Favorite sx={{ mr: 1, fontSize: 30 }} />
        <Typography variant="h5" fontWeight="bold">Expertease-SignUp</Typography>
      </Box>

      <Typography variant="h4" fontWeight="bold" sx={{ mt: 2, mb: 1 }}>Create an Account</Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
        Join the Expertease community and start your wellness journey.
      </Typography>

      {/* Form */}
      <form onSubmit={handleSubmit}>
        <TextField
          name="name"
          label="Full Name"
          fullWidth
          margin="normal"
          onChange={handleChange}
          InputProps={{ startAdornment: <Person sx={{ mr: 1 }} /> }}
        />
        <TextField
          name="email"
          label="Email"
          fullWidth
          margin="normal"
          onChange={handleChange}
          InputProps={{ startAdornment: <Mail sx={{ mr: 1 }} /> }}
        />
        <TextField
          name="password"
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          onChange={handleChange}
          InputProps={{ startAdornment: <Lock sx={{ mr: 1 }} /> }}
        />
        <TextField
          select
          name="role"
          label="Your Role"
          fullWidth
          margin="normal"
          value={form.role}
          onChange={handleChange}
        >
          <MenuItem value="user">User</MenuItem>
          <MenuItem value="hospital">Admin</MenuItem>
        </TextField>

        {/* Sign Up Button */}
        <Button
          type="submit"
          variant="contained"
          fullWidth
          size="large"
          disabled={isLoading}
          startIcon={isLoading && <CircularProgress size={20} color="inherit" />}
          sx={{
            mt: 3,
            py: 1.5,
            borderRadius: 2,
            bgcolor: primaryColor,
            "&:hover": { bgcolor: primaryColor },
          }}
        >
          {isLoading ? "Registering..." : "Sign Up"}
        </Button>
      </form>

      {/* Message */}
      {msg && (
        <Typography
          align="center"
          sx={{
            mt: 3,
            p: 1,
            borderRadius: 1,
            bgcolor: msg.includes("successful") ? "#E8F5E9" : "#FFEBEE",
            color: msg.includes("successful") ? "#2E7D32" : "#C62828",
          }}
        >
          {msg}
        </Typography>
      )}

      {/* Login link */}
      <Typography variant="body2" align="center" sx={{ mt: 3, color: "text.secondary" }}>
        Already have an account?{" "}
        <Link
          href="#"
          onClick={(e) => {
            e.preventDefault();
            navigate("/login");
          }}
          sx={{ color: primaryColor, ml: 0.5, fontWeight: "medium", textDecoration: "none" }}
        >
          Log in
        </Link>
      </Typography>
    </Box>
  );
};

export default Signup;
