import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, CircularProgress } from '@mui/material';

const WelcomePage = () => {
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState(20);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (countdown <= 0) {
      navigate('/dashboard'); // Changed to your meal planner route
    }
  }, [countdown, navigate]);

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      height: '100vh',
      textAlign: 'center'
    }}>
      <Typography variant="h3" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
        🎉 Welcome to Your Nutrition Journey!
      </Typography>
      
      <CircularProgress size={80} thickness={4} sx={{ mb: 4 }} />
      
      <Typography variant="h5">
        Redirecting to your personalized dashboard in {countdown} seconds...
      </Typography>
      
      <Typography variant="body1" sx={{ mt: 2, color: 'text.secondary' }}>
        We're crunching the numbers and preparing your custom meal plan!
      </Typography>
    </Box>
  );
};

export default WelcomePage;