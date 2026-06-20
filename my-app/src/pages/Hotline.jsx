// import React, { useState, useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, Button, AppBar, Toolbar, Avatar, Radio, RadioGroup, FormControlLabel } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';

// const Hotline = () => {
//   const [unit, setUnit] = useState('US_Standard');
//   const [energyUnit, setEnergyUnit] = useState('Calories');
//   const navigate = useNavigate();
//   const containerRef = useRef(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".app-bar", { opacity: 0, y: -50, duration: 1 });
//       gsap.from(".content-container", { opacity: 0, y: 50, duration: 1, delay: 0.3 });
//       gsap.from(".unit-card", { opacity: 0, y: 30, stagger: 0.2, duration: 1, delay: 0.5 });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleUnitChange = (event) => {
//     setUnit(event.target.value);
//   };

//   const handleEnergyUnitChange = (event) => {
//     setEnergyUnit(event.target.value);
//   };

//   const handleContinue = () => {
//     navigate("/UserPreference/GoalSelector", { replace: true });
//   };

//   return (
//     <>


//       <Box className="content-container" sx={{ 
//         flexGrow: 1,
//         width: '100%',
//         padding: 4,
//         px: { xs: 2, sm: 4 },
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//       }}>
//         <ProgressIndicator currentStep={3} />
//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           color: '#333',
//           textAlign: 'center',
//           width: '100%',
//           mb: 4,
//           fontSize: { xs: '2rem', sm: '2.5rem' },
//         }}>
//           How do you measure things?
//         </Typography>
//         <Typography variant="subtitle1" gutterBottom sx={{ 
//           color: '#666',
//           textAlign: 'center',
//           width: '100%',
//           mb: 6,
//         }}>
//           We will use this to set goals and display amounts in recipes.
//         </Typography>

//         <Grid container spacing={4} sx={{ 
//           width: '100%',
//           maxWidth: '800px',
//           margin: '0 auto',
//         }}>
//           <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
//             <Card 
//               className="unit-card"
//               sx={{ 
//                 width: '100%',
//                 maxWidth: '600px',
//                 borderRadius: '16px',
//                 backgroundColor: 'white',
//                 boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//                 transition: 'transform 0.3s, box-shadow 0.3s',
//                 '&:hover': { 
//                   transform: 'translateY(-10px)',
//                   boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//                 },
//               }}
//             >
//               <CardContent sx={{ p: 3 }}>
//                 <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
//                   Preferred units
//                 </Typography>
//                 <RadioGroup
//                   value={unit}
//                   onChange={handleUnitChange}
//                 >
//                   <FormControlLabel value="US_Standard" control={<Radio />} label="US Standard" />
//                   <FormControlLabel value="Metric" control={<Radio />} label="Metric" />
//                 </RadioGroup>
//               </CardContent>
//             </Card>
//           </Grid>

//           <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'center' }}>
//             <Card 
//               className="unit-card"
//               sx={{ 
//                 width: '100%',
//                 maxWidth: '600px',
//                 borderRadius: '16px',
//                 backgroundColor: 'white',
//                 boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//                 transition: 'transform 0.3s, box-shadow 0.3s',
//                 '&:hover': { 
//                   transform: 'translateY(-10px)',
//                   boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//                 },
//               }}
//             >
//               <CardContent sx={{ p: 3 }}>
//                 <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
//                   Preferred unit of energy
//                 </Typography>
//                 <RadioGroup
//                   value={energyUnit}
//                   onChange={handleEnergyUnitChange}
//                 >
//                   <FormControlLabel value="Calories" control={<Radio />} label="Calories" />
//                   <FormControlLabel value="Kilojoules" control={<Radio />} label="Kilojoules" />
//                 </RadioGroup>
//               </CardContent>
//             </Card>
//           </Grid>
//         </Grid>

//         <Box sx={{ 
//           display: 'flex', 
//           justifyContent: 'center', 
//           mt: 6,
//           width: '100%',
//         }}>
//           <Button 
//             variant="contained" 
//             onClick={handleContinue}
//             sx={{
//               backgroundColor: '#333',
//               color: 'white',
//               fontWeight: 'bold',
//               padding: '12px 24px',
//               borderRadius: '12px',
//               fontSize: '1rem',
//               '&:hover': { backgroundColor: '#555' }
//             }}
//           >
//             Continue
//           </Button>
//         </Box>
//       </Box>

//     </>
//   );
// };

// export default Hotline;

import React from 'react';
import {
  Box, Typography, Card, CardContent, Grid,
  Radio, RadioGroup, FormControlLabel
} from '@mui/material';

const Hotline = ({ data = {}, onUpdate }) => {
  const unitPreferences = data || {};
  const handleUnitChange = (event) => {
    onUpdate({
      unitSystem: event.target.value,
      energyUnit: unitPreferences.energyUnit || 'Calories'
    });
  };

  const handleEnergyUnitChange = (event) => {
    onUpdate({
      unitSystem: unitPreferences.unitSystem || 'Metric', // Provide default
      energyUnit: event.target.value
    });
  };

  return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      flexGrow: 1,
      width: '100%',
      p: 3,
      maxWidth: 1200,
      margin: '0 auto'
    }}>
      <Typography variant="h4" sx={{
        fontWeight: 'bold',
        textAlign: 'center',
        mb: 4,
        fontSize: { xs: '1.8rem', sm: '2.2rem' },
        color: 'text.primary'
      }}>
        Measurement Preferences
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Unit System
              </Typography>
              <RadioGroup
                value={unitPreferences.unitSystem || ''}
                onChange={handleUnitChange}
              >
                <FormControlLabel
                  value="US_Standard"
                  control={<Radio color="primary" />}
                  label="US Standard (lbs, feet, cups)"
                />
                <FormControlLabel
                  value="Metric"
                  control={<Radio color="primary" />}
                  label="Metric (kg, meters, ml)"
                />
              </RadioGroup>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Energy Measurement
              </Typography>
              <RadioGroup
                value={unitPreferences.energyUnit || ''}
                onChange={handleEnergyUnitChange}
              >
                <FormControlLabel
                  value="Calories"
                  control={<Radio color="primary" />}
                  label="Calories (kcal)"
                />
                <FormControlLabel
                  value="Kilojoules"
                  control={<Radio color="primary" />}
                  label="Kilojoules (kJ)"
                />
              </RadioGroup>

            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4, p: 3, bgcolor: 'background.default', borderRadius: 3 }}>
        <Typography variant="body2" color="text.secondary">
          Your selection will be used for:</Typography>
        <ul>
          <li>Recipe measurements and ingredient quantities</li>
          <li>Nutrition information display</li>
          <li>Progress tracking and goal setting</li>
        </ul>

      </Box>
    </Box>
  );
};

export default Hotline;