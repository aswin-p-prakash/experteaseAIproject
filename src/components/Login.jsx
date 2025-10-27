import React, { useState } from "react";
import { 
  TextField, Button, Box, Typography, Link, Switch, FormControlLabel, CircularProgress 
} from "@mui/material";
import { Favorite, Google, Mail, Lock } from "@mui/icons-material";

// Mock API function for demonstration
const mockAuth = (form) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const isSuccess = form.email === "test@expertease.com" && form.password === "password";
      if (isSuccess) resolve({ data: { token: "mock-auth-token-12345" } });
      else reject({ response: { data: { message: "Invalid email or password." } } });
    }, 1000);
  });
};

const Login = ({ onNavigateToSignup }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleToggle = () => setRememberMe(!rememberMe);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    setMsg("");
    setIsLoading(true);

    try {
      const res = await mockAuth(form);
      localStorage.setItem("token", res.data.token);
      setMsg("Login successful! Redirecting...");
      // window.location.href = "/dashboard"; // Future redirect
    } catch (err) {
      setMsg(err.response?.data?.message || "Error logging in.");
    } finally {
      setIsLoading(false);
    }
  };

  const primaryColor = "#4F46E5";

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", bgcolor: "#F9FAFB" }}>
      <Box sx={{ maxWidth: 400, mx: "auto", p: 4, borderRadius: 3, boxShadow: 3, bgcolor: "white" }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1, color: primaryColor }}>
          <Favorite sx={{ mr: 1, fontSize: 30 }} />
          <Typography variant="h5" fontWeight="bold">Expertease</Typography>
        </Box>
        <Typography variant="h4" fontWeight="bold" sx={{ mt: 2, mb: 1 }}>Welcome back</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Your personalized path to wellness starts here.
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField name="email" label="Email" fullWidth margin="normal" onChange={handleChange} 
            InputProps={{ startAdornment: <Mail sx={{ color: "grey.500", mr: 1 }} /> }} />
          <TextField name="password" label="Password" type="password" fullWidth margin="normal" onChange={handleChange} 
            InputProps={{ startAdornment: <Lock sx={{ color: "grey.500", mr: 1 }} /> }} />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mt: 1, mb: 3 }}>
            <Link href="#" variant="body2" sx={{ color: primaryColor, textDecoration: "none" }}>Forgot password?</Link>
            <FormControlLabel
              control={<Switch checked={rememberMe} onChange={handleToggle} color="primary" />}
              label={<Typography variant="body2" color="text.secondary">Remember me</Typography>}
              labelPlacement="start"
            />
          </Box>

          <Button type="submit" variant="contained" fullWidth size="large"
            disabled={isLoading}
            startIcon={isLoading && <CircularProgress size={20} color="inherit" />}
            sx={{ mt: 2, py: 1.5, borderRadius: 2, bgcolor: primaryColor, '&:hover': { bgcolor: primaryColor } }}
          >
            {isLoading ? "Logging In..." : "Log in"}
          </Button>
        </form>

        <Box sx={{ display: "flex", alignItems: "center", my: 3 }}>
          <Box sx={{ flexGrow: 1, borderBottom: 1, borderColor: "grey.300" }} />
          <Typography variant="body2" sx={{ mx: 2, color: "text.secondary" }}>OR</Typography>
          <Box sx={{ flexGrow: 1, borderBottom: 1, borderColor: "grey.300" }} />
        </Box>
        <Button variant="outlined" fullWidth size="large" startIcon={<Google sx={{ color: "#EA4335" }} />}
          sx={{ py: 1.5, borderRadius: 2, borderColor: "grey.300", color: "text.primary" }}
          onClick={() => setMsg("Google login not implemented.")}
        >
          Continue with Google
        </Button>

        {msg && <Typography align="center" sx={{ mt: 3, p: 1, borderRadius: 1, bgcolor: msg.includes("successful") ? "#E8F5E9" : "#FFEBEE", color: msg.includes("successful") ? "#2E7D32" : "#C62828" }}>{msg}</Typography>}

        <Typography variant="body2" align="center" sx={{ mt: 3, color: "text.secondary" }}>
          Don't have an account? 
          <Link href="#" onClick={(e) => { e.preventDefault(); onNavigateToSignup(); }}
            sx={{ color: primaryColor, ml: 0.5, fontWeight: "medium", textDecoration: "none" }}>
            Sign up
          </Link>
        </Typography>
      </Box>
    </Box>
  );
};

export default Login;
