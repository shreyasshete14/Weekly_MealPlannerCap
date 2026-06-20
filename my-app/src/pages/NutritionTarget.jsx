// import React, { useState, useLayoutEffect, useRef, useEffect } from 'react';
// import { 
//   Box, Typography, Button, IconButton, Grid, AppBar, Toolbar, Avatar,
//   Card, CardContent, Divider, TextField
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import EditIcon from '@mui/icons-material/Edit';
// import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

// import ProgressIndicator from '../components/ProcessIndicator';
// import NutritionIcons from '../components/NutritionIcons';

// const NutritionTargets = () => {
//   const navigate = useNavigate();
//   const containerRef = useRef();
//   const [isEditing, setIsEditing] = useState(false);
//   const [targets, setTargets] = useState({
//     calories: 1991,
//     carbs: 244,
//     fats: 64,
//     proteins: 144
//   });

//   // Simulated calculation based on previous user info
//   useEffect(() => {
//     // In real app, calculate based on user data from previous steps
//     const calculatedTargets = {
//       calories: calculateCalories(),
//       carbs: calculateCarbs(),
//       fats: calculateFats(),
//       proteins: calculateProteins()
//     };
//     setTargets(calculatedTargets);
//   }, []);

//   const calculateCalories = () => {
//     // Example calculation (replace with your actual formula)
//     return Math.floor(10 * 70 + 6.25 * 175 - 5 * 30 + 5); // Mock BMR calculation
//   };

//   const calculateCarbs = () => Math.floor(targets.calories * 0.5 / 4); // 50% of calories
//   const calculateFats = () => Math.floor(targets.calories * 0.3 / 9); // 30% of calories
//   const calculateProteins = () => Math.floor(targets.calories * 0.2 / 4); // 20% of calories

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".nutrition-card", {
//         duration: 0.6,
//         y: 30,
//         opacity: 0,
//         stagger: 0.15,
//         ease: "power2.out",
//         delay: 0.3
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleSave = () => {
//     setIsEditing(false);
//     // Here you would typically send updated targets to your backend
//   };

//   return (
//     <Box sx={{ 
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f8fafc'
//     }}>
//       <AppBar position="fixed" sx={{ 
//         bgcolor: 'background.paper',
//         boxShadow: '0 2px 12px rgba(0, 0, 0, 0.05)'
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

//       <Box ref={containerRef} sx={{
//         flexGrow: 1,
//         width: '100%',
//         pt: '64px',
//         px: { xs: 2, sm: 4 },
//         pb: 4
//       }}>
//         <Box sx={{ 
//           maxWidth: '800px',
//           mx: 'auto',
//           position: 'relative'
//         }}>
//           <ProgressIndicator currentStep={4} sx={{ mb: 4 }} />

//           <Typography variant="h4" sx={{ 
//             fontWeight: 700,
//             textAlign: 'center',
//             mb: 2,
//             color: 'text.primary'
//           }}>
//             Your Nutrition Targets
//           </Typography>

//           <Typography variant="body1" sx={{ 
//             textAlign: 'center',
//             mb: 4,
//             color: 'text.secondary',
//             maxWidth: '600px',
//             mx: 'auto'
//           }}>
//             Based on your profile information. Click edit to adjust targets.
//           </Typography>

//           <Grid container spacing={3} sx={{ mb: 4 }}>
//             {Object.entries(targets).map(([key, value]) => (
//               <Grid item xs={12} sm={6} key={key}>
//                 <Card className="nutrition-card" sx={{ 
//                   borderRadius: 3,
//                   boxShadow: '0 8px 24px rgba(0, 0, 0, 0.03)'
//                 }}>
//                   <CardContent sx={{ p: 3 }}>
//                     <Box sx={{ 
//                       display: 'flex',
//                       alignItems: 'center',
//                       mb: 2,
//                       gap: 2
//                     }}>
//                       <NutritionIcons nutrient={key} />
//                       <Typography variant="h6" sx={{ fontWeight: 600 }}>
//                         {key.charAt(0).toUpperCase() + key.slice(1)}
//                       </Typography>
//                       <IconButton 
//                         sx={{ ml: 'auto' }}
//                         onClick={() => setIsEditing(!isEditing)}
//                       >
//                         <EditIcon />
//                       </IconButton>
//                     </Box>

//                     <Divider sx={{ my: 2 }} />

//                     {isEditing ? (
//                       <TextField
//                         fullWidth
//                         type="number"
//                         value={value}
//                         onChange={(e) => setTargets(prev => ({
//                           ...prev,
//                           [key]: e.target.value
//                         }))}
//                         variant="standard"
//                         InputProps={{
//                           endAdornment: (
//                             <Typography variant="body2" color="textSecondary">
//                               {key === 'calories' ? 'kcal/day' : 'g/day'}
//                             </Typography>
//                           )
//                         }}
//                       />
//                     ) : (
//                       <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
//                         <Typography variant="h4" sx={{ fontWeight: 700 }}>
//                           {value}
//                         </Typography>
//                         <Typography variant="body2" sx={{ 
//                           color: 'text.secondary',
//                           alignSelf: 'flex-end'
//                         }}>
//                           {key === 'calories' ? 'kcal per day' : `at least ${value}g`}
//                         </Typography>
//                       </Box>
//                     )}
//                   </CardContent>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>

//           <Box sx={{ 
//             display: 'flex',
//             justifyContent: 'flex-end',
//             gap: 2
//           }}>
//             {isEditing ? (
//               <>
//                 <Button
//                   variant="outlined"
//                   onClick={() => setIsEditing(false)}
//                   sx={{
//                     px: 4,
//                     py: 1.5,
//                     borderRadius: 2,
//                     textTransform: 'none'
//                   }}
//                 >
//                   Cancel
//                 </Button>
//                 <Button
//                   variant="contained"
//                   onClick={handleSave}
//                   sx={{
//                     px: 4,
//                     py: 1.5,
//                     borderRadius: 2,
//                     textTransform: 'none'
//                   }}
//                 >
//                   Save Changes
//                 </Button>
//               </>
//             ) : (
//               <Button
//                 variant="contained"
//                 onClick={() => navigate('/meal-plan')}
//                 sx={{
//                   px: 4,
//                   py: 1.5,
//                   borderRadius: 2,
//                   textTransform: 'none'
//                 }}
//               >
//                 Continue to Meal Plan
//               </Button>
//             )}
//           </Box>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default NutritionTargets;

import React, { useEffect } from 'react';
import { Box, Typography, Card, CardContent, Grid, useMediaQuery } from '@mui/material';

const NutritionTarget = ({ metrics, goals, data, onUpdate }) => {
  const isMobile = useMediaQuery('(max-width:600px)');

  // Define activity level multipliers outside the calculation function
  const activityMap = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    athlete: 1.9
  };

  // Calculate nutritional requirements
  const calculateNutrition = () => {
    if (!metrics?.bmr || !metrics?.activity || !goals?.action) return null;

    // Calculate TDEE using the activity multiplier
    const activityMultiplier = activityMap[metrics.activity] || 1.2;
    const tdee = metrics.bmr * activityMultiplier;

    // Calorie adjustments based on goals
    let calories = tdee;
    if (goals.action.includes('Lose Fat')) calories -= 500;
    if (goals.action.includes('Build Muscle')) calories += 500;

    // Macronutrient ratios
    const ratioMap = {
      'Lose Fat': { protein: 0.4, carbs: 0.3, fat: 0.3 },
      'Maintain Weight': { protein: 0.3, carbs: 0.4, fat: 0.3 },
      'Build Muscle': { protein: 0.3, carbs: 0.5, fat: 0.2 }
    };

    const selectedGoal = goals.action.find(g => g in ratioMap) || 'Maintain Weight';
    const { protein: pRatio, carbs: cRatio, fat: fRatio } = ratioMap[selectedGoal];

    // Return all calculated values including activity multiplier
    return {
      calories: Math.round(calories),
      protein: Math.round((calories * pRatio) / 4),
      carbs: Math.round((calories * cRatio) / 4),
      fat: Math.round((calories * fRatio) / 9),
      bmr: Math.round(metrics.bmr),
      tdee: Math.round(tdee),
      activityMultiplier: activityMultiplier.toFixed(1)
    };
  };

  const nutrition = calculateNutrition();

  useEffect(() => {
    // Only update if values actually change
    if (
      nutrition.calories !== data.calories ||
      nutrition.protein !== data.protein ||
      nutrition.carbs !== data.carbs ||
      nutrition.fat !== data.fat ||
      nutrition.bmr !== data.bmr ||
      nutrition.tdee !== data.tdee
    ) {
      onUpdate({
        calories: nutrition.calories,
        protein: nutrition.protein,
        carbs: nutrition.carbs,
        fat: nutrition.fat,
        bmr: nutrition.bmr,
        tdee: nutrition.tdee
      });
    }
  }, [nutrition, data, onUpdate]);

  if (!nutrition) return (
    <Typography variant="h6" textAlign="center" sx={{ p: 4 }}>
      Complete previous steps to calculate your nutrition plan
    </Typography>
  );

  return (
    <Box sx={{ p: 3, maxWidth: 1200, margin: '0 auto' }}>
      <Typography variant="h4" sx={{
        fontWeight: 'bold',
        textAlign: 'center',
        mb: 4,
        fontSize: isMobile ? '1.8rem' : '2.2rem'
      }}>
        Your Nutrition Plan
      </Typography>

      <Grid container spacing={3}>
        {/* Metabolic Info */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" color="primary" gutterBottom>
                Metabolic Profile
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography>Base Metabolic Rate (BMR):</Typography>
                <Typography fontWeight="bold">{nutrition.bmr} kcal</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography>Total Daily Energy Expenditure (TDEE):</Typography>
                <Typography fontWeight="bold">{nutrition.tdee} kcal</Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Adjusted Daily Calories:</Typography>
                <Typography fontWeight="bold" color="secondary">
                  {nutrition.calories} kcal
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Macronutrient Targets */}
        <Grid item xs={12} md={6}>
          <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
            <CardContent>
              <Typography variant="h6" color="primary" gutterBottom>
                Daily Macronutrients
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h4" fontWeight="bold" color="success.main">
                      {nutrition.protein}g
                    </Typography>
                    <Typography variant="body2">Protein</Typography>
                  </Box>
                </Grid>

                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h4" fontWeight="bold" color="info.main">
                      {nutrition.carbs}g
                    </Typography>
                    <Typography variant="body2">Carbs</Typography>
                  </Box>
                </Grid>

                <Grid item xs={4}>
                  <Box textAlign="center">
                    <Typography variant="h4" fontWeight="bold" color="warning.main">
                      {nutrition.fat}g
                    </Typography>
                    <Typography variant="body2">Fat</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Explanation */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3, boxShadow: 3, bgcolor: 'background.default' }}>
            <CardContent>
              <Typography variant="body1" component="div">
                This plan is calculated based on:
                <ul>
                  <li>Your BMR of {nutrition.bmr} kcal/day</li>
                  <li>
                    {metrics.activity} activity level (
                    {nutrition.activityMultiplier}× multiplier)
                  </li>
                  <li>Goal: {goals.action.join(', ')}</li>
                </ul>
                <Typography variant="body2" color="text.secondary">
                  Macronutrient distribution optimized for{' '}
                  {goals.action.includes('Build Muscle')
                    ? 'muscle growth'
                    : goals.action.includes('Lose Fat')
                      ? 'fat loss'
                      : 'weight maintenance'}.
                </Typography>
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default NutritionTarget;