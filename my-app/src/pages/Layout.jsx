import { Box, AppBar, Toolbar, Typography, Avatar } from '@mui/material';
import ProgressIndicator from './ProgressIndicator';

export const Layout = ({ children, currentStep }) => {
  return (
    <Box sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh', 
      width: '100vw',
      overflowX: 'hidden',
      background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
    }}>
      <AppBar position="fixed" sx={{ 
        width: '100vw',
        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
        backdropFilter: 'blur(10px)',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
        color: '#333',
        zIndex: 1200,
      }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Plan Your Meal
          </Typography>
          <Avatar alt="User Name" src="/static/images/avatar/1.jpg" />
        </Toolbar>
      </AppBar>

      <Box sx={{ 
        flexGrow: 1,
        width: '100%',
        padding: 4,
        px: { xs: 2, sm: 4 },
        pt: '100px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        <ProgressIndicator currentStep={currentStep} />
        {children}
      </Box>
    </Box>
  );
};