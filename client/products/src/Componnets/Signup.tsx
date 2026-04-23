import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../context/AuthContext";
import { Container, Paper, Typography, TextField, Button, Box, Avatar } from '@mui/material';
import { PersonAdd, Person, Email, Lock } from '@mui/icons-material';

export function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }

    // Mock signup - in real app, create account
    login(formData.name, formData.email);

    alert("Account created successfully!");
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
            <PersonAdd />
          </Avatar>
          <Typography variant="h4" component="h1" gutterBottom>
            Create Account
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Sign up to start adding products
          </Typography>
        </Box>

        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <TextField
            label="Full Name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="John Doe"
            InputProps={{
              startAdornment: <Person sx={{ mr: 1 }} />,
            }}
          />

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

          <TextField
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            required
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            InputProps={{
              startAdornment: <Lock sx={{ mr: 1 }} />,
            }}
          />

          <Button type="submit" variant="contained" size="large">
            Create Account
          </Button>
        </Box>

        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{" "}
            <Link to="/login" style={{ color: 'inherit', textDecoration: 'none' }}>
              Login
            </Link>
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}