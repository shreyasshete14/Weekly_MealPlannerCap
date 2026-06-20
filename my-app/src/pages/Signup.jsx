import React, { useState } from 'react';
import { useNavigate, Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Link,
  FormControlLabel,
  Checkbox,
  Divider,
  Alert,
  CircularProgress
} from '@mui/material';
import { Google, Apple } from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext'; // Adjust path as needed

export default function SignupPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '', // Add this
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
  
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match!");
      return;
    }
 
    setLoading(true);
  
    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json" 
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          username: formData.username
        })
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Signup failed");
      }
     
      const data = await response.json();
      login(data.token, {
        userId: data.userId,
        email: data.email,
        username: data.username
      });
  
      navigate("/user-preferences");
  
    } catch (err) {
      setError(err.message || "Signup failed. Please try again.");
      console.error('Signup error:', err);
    } finally {
      setLoading(false);
    }
  };
  return (
    <Box sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      width: '100vw',
      background: 'linear-gradient(45deg, #f3f4f6 0%, #e5e7eb 100%)'
    }}>
      <Box sx={{
        width: '100%',
        maxWidth: 450,
        p: 4,
        borderRadius: 4,
        boxShadow: 6,
        backgroundColor: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        margin: 'auto'
      }}>
        <Typography variant="h3" sx={{
          fontWeight: 700,
          mb: 2,
          background: 'linear-gradient(45deg, #3f51b5 30%, #2196f3 90%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Create Account
        </Typography>

        {success && (
          <Alert severity="success" sx={{ mt: 2, mb: 2 }}>
            Account created successfully! Redirecting...
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%' }}>

          <TextField
            fullWidth
            label="Username"
            name="username"
            type="text"
            margin="normal"
            required
            value={formData.username}
            onChange={handleInputChange}
            inputProps={{
              minLength: 3,
              maxLength: 30
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.8)',
                '&:hover fieldset': { borderColor: 'primary.main' }
              }
            }}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            margin="normal"
            required
            value={formData.email}
            onChange={handleInputChange}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.8)',
                '&:hover fieldset': { borderColor: 'primary.main' }
              }
            }}
          />

          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            required
            value={formData.password}
            onChange={handleInputChange}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.8)',
                '&:hover fieldset': { borderColor: 'primary.main' }
              }
            }}
          />

          <TextField
            fullWidth
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            margin="normal"
            required
            value={formData.confirmPassword}
            onChange={handleInputChange}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 1,
                bgcolor: 'rgba(255,255,255,0.8)',
                '&:hover fieldset': { borderColor: 'primary.main' }
              }
            }}
          />

          <FormControlLabel
            control={<Checkbox required color="primary" />}
            label="I agree to the Terms of Service"
            sx={{ mt: 2 }}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            disabled={loading}
            sx={{
              mt: 3,
              py: 1.5,
              borderRadius: 1,
              background: 'linear-gradient(45deg, #3f51b5 30%, #2196f3 90%)',
              '&:disabled': {
                background: '#e0e0e0'
              }
            }}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Sign Up'}
          </Button>
        </Box>

        <Typography variant="body2" sx={{ mt: 3, color: 'text.secondary' }}>
          Already have an account?{' '}
          <Link component={RouterLink} to="/login" sx={{ fontWeight: 500, color: 'primary.main' }}>
            Log in
          </Link>
        </Typography>

        <Divider sx={{ my: 3 }}>Or continue with</Divider>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button
            variant="outlined"
            startIcon={<Google sx={{ color: '#DB4437' }} />}
            sx={{ borderRadius: 1, px: 4 }}
          >
            Google
          </Button>
          <Button
            variant="outlined"
            startIcon={<Apple sx={{ color: 'black' }} />}
            sx={{ borderRadius: 1, px: 4 }}
          >
            Apple
          </Button>
        </Box>
      </Box>
    </Box>
  );
}