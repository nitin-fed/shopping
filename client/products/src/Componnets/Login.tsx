import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Container, Paper, Typography, TextField, Button, Box, Avatar } from '@mui/material';
import { Login as login, Email, Lock } from '@mui/icons-material';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mock login - in real app, verify credentials
    const userName = formData.email.split("@")[0];
    login(userName.charAt(0).toUpperCase() + userName.slice(1), formData.email);

    alert("Login successful!");
    navigate("/products");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Container maxWidth="sm" sx={{ minHeight: 'calc(100vh - 16rem)', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 12 }}>
      <Paper elevation={1} sx={{ p: 4, width: '100%' }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Avatar sx={{ bgcolor: 'primary.light', width: 64, height: 64, mx: 'auto', mb: 2 }}>
            <login />
          </Avatar>
          <Typography variant="h4" component="h1" gutterBottom>
            Welcome Back
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Login to your account to continue
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            label="Email Address"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="you@example.com"
            InputProps={{
              startAdornment: <Email sx={{ mr: 1 }} />,
            }}
          />

          <TextField
            label="Password"
            name="password"
            type="password"
            required
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            InputProps={{
              startAdornment: <Lock sx={{ mr: 1 }} />,
            }}
          />

          <Button type="submit" variant="contained" size="large">
            Login
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Don't have an account?{" "}
            <Link to="/signup" style={{ color: 'inherit', textDecoration: 'none' }}>
              Sign up
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}