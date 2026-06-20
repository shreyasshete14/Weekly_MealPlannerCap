// import React, { useState, useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, Button, AppBar, Toolbar, Avatar, Checkbox, FormControlLabel } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';


// const GoalSelector = () => {
//   const [selectedGoal, setSelectedGoal] = useState([]);
//   const [selectedAction, setSelectedAction] = useState([]);
//   const navigate = useNavigate();
//   const containerRef = useRef(null);
//   const currentPage = 3; // Update this according to your page flow

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".app-bar", { opacity: 0, y: -50, duration: 1 });
//       gsap.from(".content-container", { opacity: 0, y: 50, duration: 1, delay: 0.3 });
//       gsap.from(".goal-card", { opacity: 0, y: 30, stagger: 0.2, duration: 1, delay: 0.5 });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleGoalChange = (goal) => {
//     setSelectedGoal(prev => 
//       prev.includes(goal) ? prev.filter(g => g !== goal) : [goal]
//     );
//   };

//   const handleActionChange = (action) => {
//     setSelectedAction(prev => 
//       prev.includes(action) ? prev.filter(a => a !== action) : [action]
//     );
//   };

//   const handleContinue = () => {
//     navigate("/UserPreference/TellYourself", { replace: true });
//   };

//   return (
//     <>

//       <Box sx={{ 
//         flexGrow: 1,
//         width: '100%',
//         padding: 4,
//         px: { xs: 2, sm: 4 },
//         pt: '100px',
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//       }}>
//         <ProgressIndicator currentStep={4} />

//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           color: '#333',
//           textAlign: 'center',
//           width: '100%',
//           mb: 4,
//           fontSize: { xs: '2rem', sm: '2.5rem' },
//         }}>
//           What is your goal?
//         </Typography>
//         <Typography variant="subtitle1" gutterBottom sx={{ 
//           color: '#666',
//           textAlign: 'center',
//           width: '100%',
//           mb: 6,
//         }}>
//           This information lets us suggest meals to help you reach your goal.
//         </Typography>

//         <Grid container spacing={4} sx={{ 
//           width: '100%',
//           maxWidth: '800px',
//           margin: '0 auto',
//         }}>
//           <Grid item xs={12}>
//             <Card sx={{ 
//               borderRadius: '16px',
//               backgroundColor: 'white',
//               boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//               transition: 'transform 0.3s, box-shadow 0.3s',
//               '&:hover': { 
//                 transform: 'translateY(-5px)',
//                 boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//               },
//             }}>
//               <CardContent sx={{ p: 3 }}>
//                 <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
//                   Set a goal
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedGoal.includes('General')}
//                         onChange={() => handleGoalChange('General')}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                           '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' }
//                         }}
//                       />
//                     }
//                     label="General Goal"
//                   />
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedGoal.includes('Exact')}
//                         onChange={() => handleGoalChange('Exact')}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                           '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' }
//                         }}
//                       />
//                     }
//                     label="Exact Goal"
//                   />
//                 </Box>
//               </CardContent>
//             </Card>
//           </Grid>

//           <Grid item xs={12}>
//             <Card sx={{ 
//               borderRadius: '16px',
//               backgroundColor: 'white',
//               boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//               transition: 'transform 0.3s, box-shadow 0.3s',
//               '&:hover': { 
//                 transform: 'translateY(-5px)',
//                 boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//               },
//             }}>
//               <CardContent sx={{ p: 3 }}>
//                 <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mb: 2 }}>
//                   I want to
//                 </Typography>
//                 <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedAction.includes('Lose')}
//                         onChange={() => handleActionChange('Lose')}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                           '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' }
//                         }}
//                       />
//                     }
//                     label="Lose fat"
//                   />
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedAction.includes('Maintain')}
//                         onChange={() => handleActionChange('Maintain')}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                           '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' }
//                         }}
//                       />
//                     }
//                     label="Maintain weight"
//                   />
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedAction.includes('Build')}
//                         onChange={() => handleActionChange('Build')}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                           '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.04)' }
//                         }}
//                       />
//                     }
//                     label="Build muscle"
//                   />
//                 </Box>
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
//             disabled={selectedGoal.length === 0 || selectedAction.length === 0}
//             sx={{
//               backgroundColor: '#333',
//               color: 'white',
//               fontWeight: 'bold',
//               padding: '12px 24px',
//               borderRadius: '12px',
//               fontSize: '1rem',
//               '&:hover': { backgroundColor: '#555' },
//               '&:disabled': { 
//                 backgroundColor: '#e0e0e0', 
//                 color: '#9e9e9e' 
//               }
//             }}
//           >
//             Continue
//           </Button>
//         </Box>
//       </Box>
//     </>
//   );
// };

// export default GoalSelector;
import React, { useLayoutEffect, useRef } from 'react';
import { 
  Box, Typography, Card, CardContent, Grid, 
  FormControlLabel, Checkbox, useMediaQuery 
} from '@mui/material';
import gsap from 'gsap';

const GoalSelector = ({ data = {}, onUpdate }) => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery('(max-width:600px)');

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Remove .app-bar and other non-existent selectors
      gsap.from(".goal-card", {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.3
      });
    }, containerRef);
  
    return () => ctx.revert();
  }, []);
  const goals = data.goal || [];
  const actions = data.action || [];

  const getBMICategory = (bmi) => {
    if (!bmi) return 'Not Available';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Healthy Weight';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  const getSuggestion = (bmi) => {
    if (!bmi) return 'Complete health metrics for personalized suggestions';
    if (bmi < 18.5) return 'Consider increasing calorie intake with nutrient-dense foods';
    if (bmi < 25) return 'Maintain a balanced diet to support your current weight';
    if (bmi < 30) return 'Consider a moderate calorie deficit with regular exercise';
    return 'Consult a nutritionist for personalized weight management';
  };

 
  const handleGoalChange = (goal) => {
    const newGoals = goals.includes(goal) 
      ? goals.filter(g => g !== goal) 
      : [...goals, goal];
    onUpdate({ goal: newGoals, action: actions }); // Preserve existing actions
  };

  const handleActionChange = (action) => {
    const newActions = data.action?.includes(action) 
      ? data.action.filter(a => a !== action) 
      : [...(data.action || []), action];
    onUpdate({ action: newActions });
  };

  const bmiValue = data.metrics?.bmi;
  const bmrValue = data.metrics?.bmr;
  const bmiCategory = getBMICategory(bmiValue);
  const suggestion = getSuggestion(bmiValue);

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
        Your Health Summary & Goals
      </Typography>

      {/* Health Summary Section */}
      <Card className="goal-card" sx={{ 
        mb: 4,
        borderRadius: 3,
        boxShadow: 2,
        bgcolor: 'background.paper'
      }}>
        <CardContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                Health Metrics
              </Typography>
              {bmiValue && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body1">
                    BMI: <strong>{bmiValue}</strong>
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: bmiValue < 18.5 ? 'warning.main' : 
                          bmiValue < 25 ? 'success.main' : 
                          bmiValue < 30 ? 'warning.dark' : 'error.main'
                  }}>
                    {bmiCategory}
                  </Typography>
                </Box>
              )}
              {bmrValue && (
                <Box>
                  <Typography variant="body1">
                    BMR: <strong>{bmrValue.toFixed(0)} calories/day</strong>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Basal Metabolic Rate
                  </Typography>
                </Box>
              )}
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ mb: 2, color: 'primary.main' }}>
                Recommendations
              </Typography>
              <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                {suggestion}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Goal Selection Section */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card className="goal-card" sx={{ 
            borderRadius: 3,
            boxShadow: 2,
            height: '100%'
          }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Goal Type
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {['General', 'Exact'].map((goal) => (
                  <FormControlLabel
                    key={goal}
                    control={
                      <Checkbox
                      checked={goals.includes(goal)}
                        onChange={() => handleGoalChange(goal)}
                        color="primary"
                      />
                    }
                    label={goal}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card className="goal-card" sx={{ 
            borderRadius: 3,
            boxShadow: 2,
            height: '100%'
          }}>
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2 }}>
                Fitness Goal
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {['Lose Fat', 'Maintain Weight', 'Build Muscle'].map((action) => (
                  <FormControlLabel
                    key={action}
                    control={
                      <Checkbox
                      checked={actions.includes(action)}
                        onChange={() => handleActionChange(action)}
                        color="primary"
                      />
                    }
                    label={action}
                  />
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default GoalSelector;