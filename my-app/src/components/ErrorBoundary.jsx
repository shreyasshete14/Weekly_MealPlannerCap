// components/ErrorBoundary.jsx
import React from 'react';
import { Box, Typography, Button, Collapse, IconButton } from '@mui/material';
import { ExpandMore, ReportProblem, Refresh } from '@mui/icons-material';

export default class ErrorBoundary extends React.Component {
  state = { 
    hasError: false, 
    error: null,
    errorInfo: null,
    showDetails: false
  };

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error Boundary Caught:", error, errorInfo);
    this.setState({ errorInfo });
    
    // Log to error monitoring service
    if (process.env.NODE_ENV === 'production') {
      // Example: logErrorToService(error, errorInfo);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  toggleDetails = () => {
    this.setState(prev => ({ showDetails: !prev.showDetails }));
  };

  render() {
    const { hasError, error, errorInfo, showDetails } = this.state;
    const { children } = this.props;

    if (hasError) {
      return (
        <Box sx={{ 
          p: 4, 
          textAlign: 'center',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          backgroundColor: 'background.default'
        }}>
          <ReportProblem sx={{ 
            fontSize: 80, 
            color: 'error.main',
            mb: 2 
          }} />
          
          <Typography variant="h4" gutterBottom>
            Oops! Something went wrong
          </Typography>
          
          <Typography variant="body1" sx={{ mb: 3 }}>
            We're sorry for the inconvenience. Please try refreshing the page.
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<Refresh />}
              onClick={this.handleReload}
              sx={{ mr: 2 }}
            >
              Reload Application
            </Button>
            
            <Button
              variant="outlined"
              color="secondary"
              onClick={this.toggleDetails}
              endIcon={<ExpandMore sx={{ 
                transform: showDetails ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.3s'
              }} />}
            >
              {showDetails ? 'Hide' : 'Show'} Details
            </Button>
          </Box>

          <Collapse in={showDetails}>
            <Box sx={{ 
              textAlign: 'left',
              p: 2,
              mt: 2,
              backgroundColor: 'error.light',
              borderRadius: 1,
              wordBreak: 'break-word'
            }}>
              <Typography variant="subtitle2" gutterBottom>
                Error Details:
              </Typography>
              <Typography variant="body2" component="pre" sx={{ 
                fontFamily: 'monospace',
                fontSize: 12,
                whiteSpace: 'pre-wrap'
              }}>
                {error && error.toString()}
                <br />
                {errorInfo?.componentStack}
              </Typography>
            </Box>
          </Collapse>

          {process.env.NODE_ENV === 'development' && (
            <Typography variant="caption" sx={{ 
              mt: 3,
              display: 'block',
              color: 'text.secondary'
            }}>
              (This error is only visible in development mode)
            </Typography>
          )}
        </Box>
      );
    }

    return children;
  }
}