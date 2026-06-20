// import React, { useState, useLayoutEffect, useRef } from 'react';
// import { 
//   Box, Typography, Button, TextField, FormControl, Select, MenuItem,
//   ToggleButtonGroup, ToggleButton, Grid, AppBar, Toolbar, Avatar
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';

// const UserInfo = () => {
//   const navigate = useNavigate();
//   const [gender, setGender] = useState('');
//   const [height, setHeight] = useState({ feet: '', inches: '' });
//   const [weight, setWeight] = useState('');
//   const [age, setAge] = useState('');
//   const [bodyFat, setBodyFat] = useState('');
//   const [activity, setActivity] = useState('');
//   const containerRef = useRef();

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".animate-item", {
//         duration: 0.8,
//         y: 30,
//         opacity: 0,
//         stagger: 0.15,
//         ease: "power2.out",
//         delay: 0.3,
//         immediateRender: false // Crucial for refresh behavior
//       });
//     }, containerRef);

//     return () => ctx.revert(); // Proper cleanup
//   }, []);

//   const handleContinue = () => navigate('/UserPreference/NutritionTarget');

//   const isFormValid = () => {
//     return gender && height.feet && weight && age && bodyFat && activity;
//   };

//   return (
//     <Box sx={{ 
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f8f9fa'
//     }}>
//       {/* Header */}
//       <AppBar position="fixed" sx={{ 
//         bgcolor: 'background.paper',
//         boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)'
//       }}>
//         <Toolbar>
//           <Typography variant="h6" sx={{ 
//             fontWeight: 700, 
//             color: 'text.primary',
//             flexGrow: 1
//           }}>
//             Plan Your Meal
//           </Typography>
//           <Avatar src="/static/images/avatar/1.jpg" />
//         </Toolbar>
//       </AppBar>

//       {/* Main Content */}
//       <Box ref={containerRef} sx={{
//         flexGrow: 1,
//         width: '100%',
//         pt: '64px',
//         px: { xs: 2, sm: 4 },
//         pb: 4,
//         overflow: 'visible'
//       }}>
//         <Box sx={{ 
//           maxWidth: '800px',
//           mx: 'auto',
//           position: 'relative'
//         }}>
//           {/* Progress */}
//           <Box className="animate-item" sx={{ mb: 4 }}>
//             <ProgressIndicator currentStep={5} />
//           </Box>

//           {/* Heading */}
//           <Typography variant="h4" className="animate-item" sx={{ 
//             fontWeight: 700,
//             textAlign: 'center',
//             mb: 2,
//             color: 'text.primary'
//           }}>
//             Tell us about yourself
//           </Typography>

//           <Typography variant="body1" className="animate-item" sx={{ 
//             textAlign: 'center',
//             mb: 4,
//             color: 'text.secondary'
//           }}>
//             This information helps us calculate your daily nutritional needs.
//           </Typography>

//           {/* Form Container */}
//           <Box sx={{
//             backgroundColor: 'background.paper',
//             borderRadius: 4,
//             p: { xs: 3, sm: 4 },
//             boxShadow: 3
//           }}>
//             {/* Gender */}
//             <Box className="animate-item" sx={{ mb: 4 }}>
//               <Typography variant="subtitle1" sx={{ 
//                 fontWeight: 600,
//                 mb: 2,
//                 color: 'text.primary'
//               }}>
//                 Gender
//               </Typography>
//               <ToggleButtonGroup
//                 color="primary"
//                 value={gender}
//                 exclusive
//                 onChange={(e, val) => setGender(val)}
//                 fullWidth
//                 sx={{ gap: 1.5 }}
//               >
//                 {['Male', 'Female', 'Non-Binary'].map((option) => (
//                   <ToggleButton
//                     key={option}
//                     value={option.toLowerCase()}
//                     sx={{
//                       py: 1.5,
//                       borderRadius: 2,
//                       border: '1px solid',
//                       borderColor: 'divider',
//                       textTransform: 'none',
//                       fontWeight: 500,
//                       '&.Mui-selected': {
//                         bgcolor: 'primary.main',
//                         color: 'primary.contrastText'
//                       }
//                     }}
//                   >
//                     {option}
//                   </ToggleButton>
//                 ))}
//               </ToggleButtonGroup>
//             </Box>

//             {/* Height */}
//             <Grid container spacing={3}>
//               <Grid item xs={12} md={6}>
//                 <Box className="animate-item">
//                   <Typography variant="subtitle1" sx={{ 
//                     fontWeight: 600,
//                     mb: 1.5,
//                     color: 'text.primary'
//                   }}>
//                     Height
//                   </Typography>
//                   <Box sx={{ display: 'flex', gap: 2 }}>
//                     <TextField
//                       fullWidth
//                       label="Feet"
//                       type="number"
//                       value={height.feet}
//                       onChange={(e) => setHeight(p => ({...p, feet: e.target.value}))}
//                     />
//                     <TextField
//                       fullWidth
//                       label="Inches"
//                       type="number"
//                       value={height.inches}
//                       onChange={(e) => setHeight(p => ({...p, inches: e.target.value}))}
//                     />
//                   </Box>
//                 </Box>
//               </Grid>

//               {/* Weight */}
//               <Grid item xs={12} md={6}>
//                 <Box className="animate-item">
//                   <Typography variant="subtitle1" sx={{ 
//                     fontWeight: 600,
//                     mb: 1.5,
//                     color: 'text.primary'
//                   }}>
//                     Weight (lbs)
//                   </Typography>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     value={weight}
//                     onChange={(e) => setWeight(e.target.value)}
//                   />
//                 </Box>
//               </Grid>

//               {/* Age */}
//               <Grid item xs={12} md={6}>
//                 <Box className="animate-item">
//                   <Typography variant="subtitle1" sx={{ 
//                     fontWeight: 600,
//                     mb: 1.5,
//                     color: 'text.primary'
//                   }}>
//                     Age (years)
//                   </Typography>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     value={age}
//                     onChange={(e) => setAge(e.target.value)}
//                   />
//                 </Box>
//               </Grid>

//               {/* Body Fat */}
//               <Grid item xs={12} md={6}>
//                 <Box className="animate-item">
//                   <Typography variant="subtitle1" sx={{ 
//                     fontWeight: 600,
//                     mb: 1.5,
//                     color: 'text.primary'
//                   }}>
//                     Body Fat
//                   </Typography>
//                   <ToggleButtonGroup
//                     value={bodyFat}
//                     exclusive
//                     onChange={(e, val) => setBodyFat(val)}
//                     fullWidth
//                     sx={{ gap: 1.5 }}
//                   >
//                     {['Low', 'Medium', 'High'].map((option) => (
//                       <ToggleButton
//                         key={option}
//                         value={option.toLowerCase()}
//                         sx={{
//                           py: 1.5,
//                           borderRadius: 2,
//                           border: '1px solid',
//                           borderColor: 'divider',
//                           textTransform: 'none',
//                           fontWeight: 500,
//                           '&.Mui-selected': {
//                             bgcolor: 'primary.main',
//                             color: 'primary.contrastText'
//                           }
//                         }}
//                       >
//                         {option}
//                       </ToggleButton>
//                     ))}
//                   </ToggleButtonGroup>
//                 </Box>
//               </Grid>

//               {/* Activity Level */}
//               <Grid item xs={12}>
//                 <Box className="animate-item">
//                   <Typography variant="subtitle1" sx={{ 
//                     fontWeight: 600,
//                     mb: 1.5,
//                     color: 'text.primary'
//                   }}>
//                     Activity Level
//                   </Typography>
//                   <FormControl fullWidth>
//                     <Select
//                       value={activity}
//                       onChange={(e) => setActivity(e.target.value)}
//                       displayEmpty
//                       sx={{
//                         borderRadius: 2,
//                         '& .MuiSelect-select': {
//                           py: 1.5
//                         }
//                       }}
//                     >
//                       <MenuItem value="" disabled>
//                         Select activity level
//                       </MenuItem>
//                       <MenuItem value="sedentary">Sedentary (little exercise)</MenuItem>
//                       <MenuItem value="light">Light exercise (1-3 days)</MenuItem>
//                       <MenuItem value="moderate">Moderate exercise (3-5 days)</MenuItem>
//                       <MenuItem value="active">Active (6-7 days)</MenuItem>
//                       <MenuItem value="athlete">Athlete level</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Box>
//               </Grid>
//             </Grid>

//             {/* Continue Button */}
//             <Box className="animate-item" sx={{ 
//               mt: 4,
//               display: 'flex',
//               justifyContent: 'flex-end'
//             }}>
//               <Button
//                 variant="contained"
//                 size="large"
//                 onClick={handleContinue}
//                 disabled={!isFormValid()}
//                 sx={{
//                   px: 4,
//                   py: 1.5,
//                   borderRadius: 2,
//                   textTransform: 'none',
//                   fontSize: '1rem',
//                   fontWeight: 600
//                 }}
//               >
//                 Continue
//               </Button>
//             </Box>
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default UserInfo;
import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import {
  Box, Typography, TextField, FormControl, Select, MenuItem,
  ToggleButtonGroup, ToggleButton, Grid, Card, CardContent, useMediaQuery
} from '@mui/material';
import gsap from 'gsap';


const ACTIVITY_OPTIONS = [
  { label: 'Sedentary', value: 'sedentary' },
  { label: 'Light Exercise', value: 'light' },
  { label: 'Moderate Exercise', value: 'moderate' },
  { label: 'Very Active', value: 'active' },
  { label: 'Extremely Active', value: 'athlete' }
];
const UserInfo = ({ data = {}, onUpdate }) => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery('(max-width:600px)');
  const [metrics, setMetrics] = useState({
    gender: data.gender || '',
    weight: data.weight || '',
    height: data.height || '',
    age: data.age || '',
    activity: data.activity || ''
  });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".animate-item", {
        duration: 0.6,
        y: 30,
        opacity: 0,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const calculateBMI = () => {
    if (!metrics.weight || !metrics.height) return null;
    const heightInMeters = metrics.height / 100;
    return (metrics.weight / (heightInMeters ** 2)).toFixed(1);
  };

  const calculateBMR = () => {
    if (!metrics.weight || !metrics.height || !metrics.age || !metrics.gender) return null;
    return metrics.gender === 'male'
      ? 88.362 + (13.397 * metrics.weight) + (4.799 * metrics.height) - (5.677 * metrics.age)
      : 447.593 + (9.247 * metrics.weight) + (3.098 * metrics.height) - (4.330 * metrics.age);
  };

  const getBMICategory = (bmi) => {
    if (!bmi) return '';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Healthy Weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const handleChange = (field) => (value) => {
    const newMetrics = { ...metrics, [field]: value };
    setMetrics(newMetrics);
    onUpdate({
      ...newMetrics,
      bmi: calculateBMI(),
      bmr: calculateBMR()
    });
  };

  const bmi = calculateBMI();
  const bmr = calculateBMR();
  const bmiCategory = getBMICategory(bmi);

  return (
    <Box ref={containerRef} sx={{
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
        Personal Health Metrics
      </Typography>

      <Grid container spacing={3}>
        {/* Input Section */}
        <Grid item xs={12} md={6}>
          <Card className="animate-item" sx={{ borderRadius: 3, boxShadow: 2 }}>
            <CardContent>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Gender
                  </Typography>
                  <ToggleButtonGroup
                    color="primary"
                    value={metrics.gender}
                    exclusive
                    onChange={(e, val) => handleChange('gender')(val)}
                    fullWidth
                  >
                    {['Male', 'Female'].map((option) => (
                      <ToggleButton
                        key={option}
                        value={option.toLowerCase()}
                        sx={{
                          py: 1.5,
                          borderRadius: 2,
                          textTransform: 'none',
                          fontWeight: 500,
                          '&.Mui-selected': {
                            bgcolor: 'primary.main',
                            color: 'primary.contrastText'
                          }
                        }}
                      >
                        {option}
                      </ToggleButton>
                    ))}
                  </ToggleButtonGroup>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Weight (kg)"
                    type="number"
                    value={metrics.weight}
                    onChange={(e) => handleChange('weight')(e.target.value)}
                    InputProps={{ inputProps: { min: 0 } }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Height (cm)"
                    type="number"
                    value={metrics.height}
                    onChange={(e) => handleChange('height')(e.target.value)}
                    InputProps={{ inputProps: { min: 0 } }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Age"
                    type="number"
                    value={metrics.age}
                    onChange={(e) => handleChange('age')(e.target.value)}
                    InputProps={{ inputProps: { min: 0 } }}
                  />
                </Grid>

                <Grid item xs={12}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Activity Level
                  </Typography>
                  <FormControl fullWidth>
                    <Select
                      value={metrics.activity}
                      onChange={(e) => handleChange('activity')(e.target.value)}
                    >
                      {ACTIVITY_OPTIONS.map(option => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Results Section */}
        <Grid item xs={12} md={6}>
          <Card className="animate-item" sx={{
            height: '100%',
            borderRadius: 3,
            boxShadow: 2,
            bgcolor: 'background.paper'
          }}>
            <CardContent>
              <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
                Health Analysis
              </Typography>

              {bmi ? (
                <>
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                      BMI: <strong>{bmi}</strong>
                    </Typography>
                    <Typography variant="body2" sx={{
                      color: bmi < 18.5 ? 'warning.main' :
                        bmi < 25 ? 'success.main' :
                          bmi < 30 ? 'warning.dark' : 'error.main',
                      fontWeight: 500
                    }}>
                      {bmiCategory}
                    </Typography>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body1" sx={{ fontSize: '1.1rem' }}>
                      BMR: <strong>{bmr?.toFixed(0)} calories/day</strong>
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Basal Metabolic Rate
                    </Typography>
                  </Box>

                  <Box sx={{ mt: 3, p: 2, bgcolor: 'action.hover', borderRadius: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      {bmi < 18.5 ? 'Consider increasing calorie intake' :
                        bmi < 25 ? 'Maintain healthy habits' :
                          bmi < 30 ? 'Consider moderate calorie reduction' :
                            'Consult a healthcare professional'}
                    </Typography>
                  </Box>
                </>
              ) : (
                <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center' }}>
                  Complete all fields to view health analysis
                </Typography>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default UserInfo;