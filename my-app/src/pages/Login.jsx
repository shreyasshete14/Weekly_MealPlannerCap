import React, { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import {
  Box,
  Avatar,
  Typography,
  TextField,
  FormControlLabel,
  Checkbox,
  Button,
  Grid,
  Link,
  Alert,
  CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useAuth } from '../contexts/AuthContext'; // Adjust path as needed

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ 
    email: "", 
    password: "" 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);


const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError("");

  try {
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password.trim()
      }),
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Login failed");
 
    // Use context login
    login(data.token, {
      userId: data.userId,
      email: data.email,
      username: data.username
    });

    navigate(data.redirectTo || "/dashboard", { replace: true });

  } catch (err) {
    setError(err.message || "Login failed. Please check your credentials.");
  } finally {
    setLoading(false);
  }
};
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(45deg, #f3f4f6 0%, #e5e7eb 100%)",
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 500,
          p: 4,
          borderRadius: 4,
          boxShadow: 6,
          backgroundColor: "rgba(255,255,255,0.9)",
          textAlign: "center",
        }}
      >
        <Avatar sx={{ 
          m: "auto", 
          bgcolor: "primary.main", 
          width: 72, 
          height: 72 
        }}>
          <LockOutlinedIcon fontSize="large" sx={{ color: "white" }} />
        </Avatar>
        
        <Typography variant="h4" gutterBottom sx={{ mt: 2 }}>
          Welcome Back
        </Typography>
        
        <Typography variant="body2" color="text.secondary">
          Sign in to continue to your account
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <TextField
            fullWidth
            required
            label="Email Address"
            variant="outlined"
            margin="normal"
            type="email"
            autoComplete="email"
            value={credentials.email}
            onChange={(e) => setCredentials({ 
              ...credentials, 
              email: e.target.value 
            })}
          />
          
          <TextField
            fullWidth
            required
            label="Password"
            type="password"
            variant="outlined"
            margin="normal"
            autoComplete="current-password"
            value={credentials.password}
            onChange={(e) => setCredentials({ 
              ...credentials, 
              password: e.target.value 
            })}
          />

          <FormControlLabel 
            control={
              <Checkbox 
                color="primary" 
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
            } 
            label="Remember me" 
          />

          <Button 
            type="submit" 
            fullWidth 
            variant="contained" 
            color="primary" 
            sx={{ mt: 2, py: 1.5 }} 
            disabled={loading}
          >
            {loading ? (
              <CircularProgress size={24} color="inherit" />
            ) : (
              "LOGIN"
            )}
          </Button>

          <Grid container sx={{ mt: 3 }}>
            <Grid item xs={6} sx={{ textAlign: 'left' }}>
              <Link 
                component={RouterLink} 
                to="/forgot-password" 
                variant="body2"
                sx={{ color: 'text.secondary' }}
              >
                Forgot password?
              </Link>
            </Grid>
            <Grid item xs={6} sx={{ textAlign: 'right' }}>
              <Link 
                component={RouterLink} 
                to="/signup" 
                variant="body2"
                sx={{ color: 'primary.main', fontWeight: 500 }}
              >
                Create Account
              </Link>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
}