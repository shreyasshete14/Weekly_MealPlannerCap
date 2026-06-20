import { Box } from "@mui/material";
const ProgressIndicator = ({ currentStep }) => {
    const totalSteps = 8;
    return (
      <Box sx={{ 
        width: '100%',
        maxWidth: '800px',
        mb: 6,
        position: 'relative',
        px: 2
      }}>
        <Box sx={{
          height: '2px',
          backgroundColor: '#e0e0e0',
          position: 'absolute',
          top: '50%',
          left: '5%',
          right: '5%',
          transform: 'translateY(-50%)',
          zIndex: 1,
        }}>
          <Box sx={{
            width: `${((currentStep - 1) / (totalSteps - 1)) * 90}%`,
            height: '100%',
            backgroundColor: '#4caf50',
            transition: 'width 0.3s ease',
          }} />
        </Box>
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          position: 'relative',
          zIndex: 2,
        }}>
          {[...Array(totalSteps)].map((_, index) => (
            <Box key={index} sx={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: index < currentStep ? '#4caf50' : '#e0e0e0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 'bold',
              border: currentStep === index + 1 ? '2px solid #333' : 'none',
              fontSize: '0.8rem'
            }}>
              {index < currentStep ? '✓' : index + 1}
            </Box>
          ))}
        </Box>
      </Box>
    );
  };
export default ProgressIndicator;
