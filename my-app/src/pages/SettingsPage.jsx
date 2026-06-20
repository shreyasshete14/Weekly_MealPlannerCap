// // SettingsPage.jsx
// import React, { useState, useEffect } from 'react';
// import {
//     Box, Typography, Card, CardContent, Grid, Button,
//     TextField, FormControl, InputLabel, Select, MenuItem,
//     Checkbox, FormControlLabel, FormGroup, Divider, Alert,CircularProgress
// } from '@mui/material';
// import { useAuth } from '../contexts/AuthContext';
// import { DIET_OPTIONS, ACTIVITY_LEVELS } from '../constants'; // Create constants file

// const SettingsPage = () => {
//     const { user } = useAuth();
//     const [preferences, setPreferences] = useState({
//         diet: '',
//         restrictions: [],
//         metrics: {
//             gender: '',
//             weight: '',
//             height: '',
//             age: '',
//             activity: ''
//         },
//         goals: {
//             goal: [],
//             action: []
//         },
//         nutritionGoals: {
//             calories: '',
//             protein: '',
//             carbs: '',
//             fat: ''
//         },
//         unitPreferences: {
//             unitSystem: '',
//             energyUnit: ''
//         }
//     });
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState('');
//     const [success, setSuccess] = useState('');
//     const API_URL = 'http://localhost:5000/api/preferences';

//     useEffect(() => {
//         const fetchPreferences = async () => {
//             try {
//               const response = await fetch('http://localhost:5000/api/preferences', { // Add full URL
//                 headers: {
//                   Authorization: `Bearer ${localStorage.getItem('token')}`
//                 }
//               });
              
//               if (!response.ok) {
//                 const text = await response.text();
//                 throw new Error(`API Error: ${response.status} - ${text}`);
//               }
          
//               const data = await response.json();
//                 // Convert number fields to strings for input compatibility
//                 const processedData = {
//                     ...data,
//                     metrics: {
//                         ...data.metrics,
//                         weight: data.metrics.weight?.toString() || '',
//                         height: data.metrics.height?.toString() || '',
//                         age: data.metrics.age?.toString() || ''
//                     },
//                     nutritionGoals: {
//                         calories: data.nutritionGoals.calories?.toString() || '',
//                         protein: data.nutritionGoals.protein?.toString() || '',
//                         carbs: data.nutritionGoals.carbs?.toString() || '',
//                         fat: data.nutritionGoals.fat?.toString() || ''
//                     }
//                 };

//                 setPreferences(processedData);
//             } catch (err) {
//                 console.error('Fetch error:', err);
//                 setError('Failed to load preferences');
//             } finally {
//                 setLoading(false);
//             }
//         };

//         if (user) fetchPreferences();
//     }, [user]);

//     const handleInputChange = (path, value) => {
//         setPreferences(prev => {
//             const keys = path.split('.');
//             const newPrefs = { ...prev };
//             let current = newPrefs;

//             keys.forEach((key, index) => {
//                 if (index === keys.length - 1) {
//                     current[key] = value;
//                 } else {
//                     current[key] = { ...current[key] };
//                     current = current[key];
//                 }
//             });

//             return newPrefs;
//         });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setError('');
//         setSuccess('');

//         try {
//             const response = await fetch(API_URL, {
//                 method: 'POST',
//                 headers: {
//                   'Content-Type': 'application/json',
//                   Authorization: `Bearer ${localStorage.getItem('token')}`
//                 },
//                 body: JSON.stringify({ preferences })
//               });
              

//             if (!response.ok) {
//                 const errorData = await response.json();
//                 throw new Error(errorData.message || 'Failed to save preferences');
//             }

//             setSuccess('Preferences updated successfully!');
//         } catch (err) {
//             setError(err.message);
//         }
//     };

//     if (loading) return (
//         <Box sx={{ 
//           display: 'flex', 
//           flexDirection: 'column', 
//           alignItems: 'center', 
//           justifyContent: 'center', 
//           height: '100vh' 
//         }}>
//           <CircularProgress size={60} thickness={4} sx={{ mb: 3 }} />
//           <Typography variant="h6" color="textSecondary">
//             Loading your preferences...
//           </Typography>
//         </Box>
//       );

 

//     return (
//         <Box sx={{ p: 3, maxWidth: 1200, margin: '0 auto' }}>
//             <Typography variant="h4" gutterBottom sx={{ mb: 4 }}>
//                 Account Settings
//             </Typography>

//             {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
//             {success && <Alert severity="success" sx={{ mb: 3 }}>{success}</Alert>}

//             <Card>
//                 <CardContent>
//                     <form onSubmit={handleSubmit}>
//                         {/* Diet Preferences */}
//                         <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
//                             Dietary Preferences
//                         </Typography>
//                         <Grid container spacing={3}>
//                             <Grid item xs={12} md={6}>
//                                 <FormControl fullWidth>
//                                     <InputLabel>Diet Type</InputLabel>
//                                     <Select
//                                         value={preferences.diet}
//                                         label="Diet Type"
//                                         onChange={(e) => handleInputChange('diet', e.target.value)}
//                                     >
//                                         {DIET_OPTIONS.map(option => (
//                                             <MenuItem key={option} value={option}>
//                                                 {option.replace(/_/g, ' ')}
//                                             </MenuItem>
//                                         ))}
//                                     </Select>
//                                 </FormControl>
//                             </Grid>
//                         </Grid>

//                         {/* Health Metrics */}
//                         <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
//                             Health Metrics
//                         </Typography>
//                         <Grid container spacing={3}>
//                             <Grid item xs={12} md={6}>
//                                 <FormControl fullWidth>
//                                     <InputLabel>Gender</InputLabel>
//                                     <Select
//                                         value={preferences.metrics.gender}
//                                         label="Gender"
//                                         onChange={(e) => handleInputChange('metrics.gender', e.target.value)}
//                                     >
//                                         <MenuItem value="male">Male</MenuItem>
//                                         <MenuItem value="female">Female</MenuItem>
//                                         <MenuItem value="other">Other</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Grid>

//                             <Grid item xs={6} md={3}>
//                                 <TextField
//                                     fullWidth
//                                     label="Age"
//                                     type="number"
//                                     value={preferences.metrics.age}
//                                     onChange={(e) => handleInputChange('metrics.age', e.target.value)}
//                                 />
//                             </Grid>

//                             <Grid item xs={6} md={3}>
//                                 <TextField
//                                     fullWidth
//                                     label="Weight (kg)"
//                                     type="number"
//                                     value={preferences.metrics.weight || ''}
//                                     onChange={(e) => handleInputChange('metrics.weight', e.target.value)}
//                                 />
//                             </Grid>

//                             <Grid item xs={6} md={3}>
//                                 <TextField
//                                     fullWidth
//                                     label="Height (cm)"
//                                     type="number"
//                                     value={preferences.metrics.height || ''}
//                                     onChange={(e) => handleInputChange('metrics.height', e.target.value)}
//                                 />
//                             </Grid>

//                             <Grid item xs={6} md={3}>
//                                 <FormControl fullWidth>
//                                     <InputLabel>Activity Level</InputLabel>
//                                     <Select
//                                         value={preferences.metrics.activity}
//                                         label="Activity Level"
//                                         onChange={(e) => handleInputChange('metrics.activity', e.target.value)}
//                                     >
//                                         {ACTIVITY_LEVELS.map(level => (
//                                             <MenuItem key={level.value} value={level.value}>
//                                                 {level.label}
//                                             </MenuItem>
//                                         ))}
//                                     </Select>
//                                 </FormControl>
//                             </Grid>
//                         </Grid>

//                         {/* Fitness Goals */}
//                         <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
//                             Fitness Goals
//                         </Typography>
//                         <Grid container spacing={3}>
//                             <Grid item xs={12} md={6}>
//                                 <FormGroup>
//                                     <FormControlLabel
//                                         control={
//                                             <Checkbox
//                                                 checked={preferences.goals.goal.includes('Weight Loss')}
//                                                 onChange={(e) => {
//                                                     const goals = e.target.checked
//                                                         ? [...preferences.goals.goal, 'Weight Loss']
//                                                         : preferences.goals.goal.filter(g => g !== 'Weight Loss');
//                                                     handleInputChange('goals.goal', goals);
//                                                 }}
//                                             />
//                                         }
//                                         label="Weight Loss"
//                                     />
//                                     <FormControlLabel
//                                         control={
//                                             <Checkbox
//                                                 checked={preferences.goals.goal.includes('Muscle Gain')}
//                                                 onChange={(e) => {
//                                                     const goals = e.target.checked
//                                                         ? [...preferences.goals.goal, 'Muscle Gain']
//                                                         : preferences.goals.goal.filter(g => g !== 'Muscle Gain');
//                                                     handleInputChange('goals.goal', goals);
//                                                 }}
//                                             />
//                                         }
//                                         label="Muscle Gain"
//                                     />
//                                 </FormGroup>
//                             </Grid>
//                         </Grid>

//                         {/* Nutrition Goals */}
//                         <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
//                             Nutrition Targets
//                         </Typography>
//                         <Grid container spacing={3}>
//                             {Object.entries(preferences.nutritionGoals).map(([key, value]) => (
//                                 <Grid item xs={6} md={3} key={key}>
//                                     <TextField
//                                         fullWidth
//                                         label={`${key.charAt(0).toUpperCase() + key.slice(1)} (${preferences.unitPreferences.energyUnit})`}
//                                         type="number"
//                                         value={value}
//                                         onChange={(e) => handleInputChange(`nutritionGoals.${key}`, e.target.value)}
//                                     />
//                                 </Grid>
//                             ))}
//                         </Grid>

//                         {/* Unit Preferences */}
//                         <Typography variant="h6" gutterBottom sx={{ mt: 4 }}>
//                             Unit Preferences
//                         </Typography>
//                         <Grid container spacing={3}>
//                             <Grid item xs={6} md={3}>
//                                 <FormControl fullWidth>
//                                     <InputLabel>Measurement System</InputLabel>
//                                     <Select
//                                         value={preferences.unitPreferences.unitSystem}
//                                         label="Measurement System"
//                                         onChange={(e) => handleInputChange('unitPreferences.unitSystem', e.target.value)}
//                                     >
//                                         <MenuItem value="Metric">Metric</MenuItem>
//                                         <MenuItem value="US_Standard">US Standard</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Grid>

//                             <Grid item xs={6} md={3}>
//                                 <FormControl fullWidth>
//                                     <InputLabel>Energy Unit</InputLabel>
//                                     <Select
//                                         value={preferences.unitPreferences.energyUnit}
//                                         label="Energy Unit"
//                                         onChange={(e) => handleInputChange('unitPreferences.energyUnit', e.target.value)}
//                                     >
//                                         <MenuItem value="Calories">Calories</MenuItem>
//                                         <MenuItem value="Kilojoules">Kilojoules</MenuItem>
//                                     </Select>
//                                 </FormControl>
//                             </Grid>
//                         </Grid>

//                         <Divider sx={{ my: 4 }} />

//                         <Button
//                             type="submit"
//                             variant="contained"
//                             size="large"
//                             sx={{ mt: 2 }}
//                         >
//                             Save Changes
//                         </Button>
//                     </form>
//                 </CardContent>
//             </Card>
//         </Box>
//     );
// };

// export default SettingsPage;

// SettingsPage.jsx
// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//   Box, Typography, Card, CardContent, Grid, Button,
//   TextField, FormControl, InputLabel, Select, MenuItem,
//   Checkbox, FormControlLabel, FormGroup, Divider, Alert,
//   CircularProgress, Avatar, Paper, IconButton, useTheme
// } from '@mui/material';
// import {
//   ArrowBack,
//   Restaurant,
//   FitnessCenter,
//   TrackChanges,
//   Straighten,
//   Settings,
//   Save,
//   Person,
//   Cake,
//   Height,
//   MonitorWeight,
//   DirectionsWalk,
//   DirectionsRun,
//   FitnessCenter as FitnessCenterIcon,
//   DirectionsBike,
//   SportsMartialArts
// } from '@mui/icons-material';
// import { useAuth } from '../contexts/AuthContext';


// const SettingsPage = () => {
//   const theme = useTheme();
//   const navigate = useNavigate();
//   const { user } = useAuth();
//   const [preferences, setPreferences] = useState({
//     diet: '',
//     restrictions: [],
//     metrics: {
//       gender: '',
//       weight: '',
//       height: '',
//       age: '',
//       activity: ''
//     },
//     goals: {
//       goal: [],
//       action: []
//     },
//     nutritionGoals: {
//       calories: '',
//       protein: '',
//       carbs: '',
//       fat: ''
//     },
//     unitPreferences: {
//       unitSystem: 'Metric',
//       energyUnit: 'Calories'
//     }
//   });
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//  const DIET_OPTIONS = [
//     'anything',
//     'vegan',
//     'pescetarian',
//     'ovo_vegetarian',
//     'lacto_vegetarian',
//     'ovo_lacto_vegetarian'
//   ];
  
//    const ACTIVITY_LEVELS = [
//     { 
//       value: 'sedentary', 
//       label: 'Sedentary (Little or no exercise)', 
//       icon: <DirectionsWalk /> 
//     },
//     { 
//       value: 'light', 
//       label: 'Light Exercise (1-3 days/week)', 
//       icon: <DirectionsRun /> 
//     },
//     { 
//       value: 'moderate', 
//       label: 'Moderate Exercise (3-5 days/week)', 
//       icon: <FitnessCenter /> 
//     },
//     { 
//       value: 'active', 
//       label: 'Active (6-7 days/week)', 
//       icon: <DirectionsBike /> 
//     },
//     { 
//       value: 'athlete', 
//       label: 'Athlete (Intense training 2x/day)', 
//       icon: <SportsMartialArts /> 
//     }
//   ];

//   useEffect(() => {
//     const fetchPreferences = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/preferences', {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem('token')}`
//           }
//         });

//         if (!response.ok) throw new Error('Failed to fetch preferences');
        
//         const data = await response.json();
//         const processedData = {
//           ...data,
//           metrics: {
//             ...data.metrics,
//             weight: data.metrics.weight?.toString() || '',
//             height: data.metrics.height?.toString() || '',
//             age: data.metrics.age?.toString() || ''
//           },
//           nutritionGoals: {
//             calories: data.nutritionGoals.calories?.toString() || '',
//             protein: data.nutritionGoals.protein?.toString() || '',
//             carbs: data.nutritionGoals.carbs?.toString() || '',
//             fat: data.nutritionGoals.fat?.toString() || ''
//           }
//         };
//         setPreferences(processedData);
//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (user) fetchPreferences();
//   }, [user]);

//   const handleInputChange = (path, value) => {
//     setPreferences(prev => {
//       const keys = path.split('.');
//       const newPrefs = JSON.parse(JSON.stringify(prev));
//       let current = newPrefs;
      
//       keys.forEach((key, index) => {
//         if (index === keys.length - 1) {
//           current[key] = value;
//         } else {
//           current = current[key];
//         }
//       });
//       return newPrefs;
//     });
//   };
  
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     try {
//       const response = await fetch('http://localhost:5000/api/preferences', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify({ preferences })
//       });

//       if (!response.ok) {
//         const errorData = await response.json();
//         throw new Error(errorData.message || 'Failed to save preferences');
//       }

//       setSuccess('Preferences updated successfully!');
//       setTimeout(() => setSuccess(''), 3000);
//     } catch (err) {
//       setError(err.message);
//       setTimeout(() => setError(''), 5000);
//     }
//   };


//   const handleBack = () => navigate(-1);

//   if (loading) return (
//     <Box sx={{
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '100vh',
//       backgroundColor: theme.palette.background.default
//     }}>
//       <CircularProgress size={60} thickness={4} sx={{ mb: 3, color: theme.palette.primary.main }} />
//       <Typography variant="h6" color="textSecondary">
//         Loading your preferences...
//       </Typography>
//     </Box>
//   );

//   return (
//     <Box sx={{
//       p: { xs: 2, md: 4 },
//       maxWidth: 1400,
//       margin: '0 auto',
//       minHeight: '100vh',
//       backgroundColor: theme.palette.background.default
//     }}>
//       {/* Header Section */}
//       <Box sx={{
//         display: 'flex',
//         flexDirection: { xs: 'column', md: 'row' },
//         alignItems: 'center',
//         justifyContent: 'space-between',
//         mb: 4,
//         gap: 3
//       }}>
//         <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//           <IconButton onClick={handleBack} sx={{ 
//             color: 'primary.main',
//             '&:hover': { backgroundColor: theme.palette.primary.light }
//           }}>
//             <ArrowBack fontSize="large" />
//           </IconButton>
//           <Typography variant="h3" sx={{
//             fontWeight: 700,
//             color: 'primary.main',
//             fontSize: { xs: '2rem', md: '2.5rem' }
//           }}>
//             Account Settings
//           </Typography>
//         </Box>

//         {/* User Profile Card */}
//         <Paper elevation={3} sx={{
//           p: 2,
//           display: 'flex',
//           alignItems: 'center',
//           gap: 2,
//           borderRadius: 4,
//           backgroundColor: theme.palette.background.paper,
//           minWidth: 300
//         }}>
//           <Avatar sx={{
//             bgcolor: 'secondary.main',
//             width: 56,
//             height: 56,
//             fontSize: '1.5rem',
//             color: theme.palette.common.white
//           }}>
//             {user?.username?.[0]?.toUpperCase() || 'U'}
//           </Avatar>
//           <Box>
//             <Typography variant="h6" sx={{ fontWeight: 600 }}>
//               {user?.username || 'Guest User'}
//             </Typography>
//             <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//               {user?.email || 'guest@example.com'}
//             </Typography>
//           </Box>
//         </Paper>
//       </Box>

//       {/* Main Form Content */}
//       <Card sx={{
//         borderRadius: 4,
//         boxShadow: theme.shadows[4],
//         '&:hover': { boxShadow: theme.shadows[6] },
//         transition: 'box-shadow 0.3s ease'
//       }}>
//         <CardContent>
//           <form onSubmit={handleSubmit}>
//             {/* Dietary Preferences Section */}
//             <Paper elevation={0} sx={{
//               p: 3,
//               mb: 4,
//               borderRadius: 3,
//               backgroundColor: theme.palette.background.paper
//             }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
//                 <Restaurant fontSize="large" color="primary" />
//                 <Typography variant="h5" sx={{ fontWeight: 600 }}>
//                   Dietary Preferences
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth variant="outlined">
//                     <InputLabel>Diet Type</InputLabel>
//                     <Select
//                       value={preferences.diet}
//                       label="Diet Type"
//                       onChange={(e) => handleInputChange('diet', e.target.value)}
//                       sx={{ borderRadius: 2 }}
//                     >
//                       {DIET_OPTIONS.map((option) => (
//                         <MenuItem key={option} value={option} sx={{ py: 1.5 }}>
//                           <Typography variant="body1">
//                             {option.replace(/_/g, ' ')}
//                           </Typography>
//                         </MenuItem>
//                       ))}
//                     </Select>
//                   </FormControl>
//                 </Grid>
//               </Grid>
//             </Paper>

//             {/* Health Metrics Section */}
//             <Paper elevation={0} sx={{
//               p: 3,
//               mb: 4,
//               borderRadius: 3,
//               backgroundColor: theme.palette.background.paper
//             }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
//                 <FitnessCenterIcon fontSize="large" color="primary" />
//                 <Typography variant="h5" sx={{ fontWeight: 600 }}>
//                   Health Metrics
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth variant="outlined">
//                     <InputLabel>Gender</InputLabel>
//                     <Select
//                       value={preferences.metrics.gender}
//                       label="Gender"
//                       onChange={(e) => handleInputChange('metrics.gender', e.target.value)}
//                     >
//                       <MenuItem value="male">Male</MenuItem>
//                       <MenuItem value="female">Female</MenuItem>
//                       <MenuItem value="other">Other</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Grid>

//                 {[
//                   { label: 'Age', icon: <Cake />, path: 'metrics.age', unit: 'years' },
//                   { label: 'Weight', icon: <MonitorWeight />, path: 'metrics.weight', unit: 'kg' },
//                   { label: 'Height', icon: <Height />, path: 'metrics.height', unit: 'cm' }
//                 ].map((field, index) => (
//                   <Grid item xs={12} sm={6} md={4} key={index}>
//                     <TextField
//                       fullWidth
//                       label={`${field.label} (${field.unit})`}
//                       type="number"
//                       variant="outlined"
//                       value={preferences.metrics[field.path.split('.')[1]]}
//                       onChange={(e) => handleInputChange(field.path, e.target.value)}
//                       InputProps={{
//                         startAdornment: (
//                           <Box sx={{ mr: 1, color: 'text.secondary' }}>
//                             {field.icon}
//                           </Box>
//                         )
//                       }}
//                     />
//                   </Grid>
//                 ))}

//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth variant="outlined">
//                     <InputLabel>Activity Level</InputLabel>
//                     <Select
//                       value={preferences.metrics.activity}
//                       label="Activity Level"
//                       onChange={(e) => handleInputChange('metrics.activity', e.target.value)}
//                     >
//                       {ACTIVITY_LEVELS.map((level) => (
//                         <MenuItem key={level.value} value={level.value} sx={{ py: 1.5 }}>
//                           <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
//                             {level.icon}
//                             <Typography variant="body1">
//                               {level.label}
//                             </Typography>
//                           </Box>
//                         </MenuItem>
//                       ))}
//                     </Select>
//                   </FormControl>
//                 </Grid>
//               </Grid>
//             </Paper>

//             {/* Fitness Goals Section */}
//             <Paper elevation={0} sx={{
//               p: 3,
//               mb: 4,
//               borderRadius: 3,
//               backgroundColor: theme.palette.background.paper
//             }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
//                 <TrackChanges fontSize="large" color="primary" />
//                 <Typography variant="h5" sx={{ fontWeight: 600 }}>
//                   Fitness Goals
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <FormGroup>
//                     {['Weight Loss', 'Muscle Gain', 'Endurance', 'Flexibility'].map((goal) => (
//                       <FormControlLabel
//                         key={goal}
//                         control={
//                           <Checkbox
//                             checked={preferences.goals.goal.includes(goal)}
//                             onChange={(e) => {
//                               const goals = e.target.checked
//                                 ? [...preferences.goals.goal, goal]
//                                 : preferences.goals.goal.filter(g => g !== goal);
//                               handleInputChange('goals.goal', goals);
//                             }}
//                             color="primary"
//                           />
//                         }
//                         label={
//                           <Typography variant="body1">
//                             {goal}
//                           </Typography>
//                         }
//                         sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
//                       />
//                     ))}
//                   </FormGroup>
//                 </Grid>
//               </Grid>
//             </Paper>

//             {/* Nutrition Targets Section */}
//             <Paper elevation={0} sx={{
//               p: 3,
//               mb: 4,
//               borderRadius: 3,
//               backgroundColor: theme.palette.background.paper
//             }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
//                 <Straighten fontSize="large" color="primary" />
//                 <Typography variant="h5" sx={{ fontWeight: 600 }}>
//                   Nutrition Targets
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 {Object.entries(preferences.nutritionGoals).map(([key, value]) => (
//                   <Grid item xs={12} sm={6} md={3} key={key}>
//                     <TextField
//                       fullWidth
//                       label={`${key.charAt(0).toUpperCase() + key.slice(1)} (${
//                         preferences.unitPreferences.energyUnit
//                       })`}
//                       type="number"
//                       variant="outlined"
//                       value={value}
//                       onChange={(e) => handleInputChange(`nutritionGoals.${key}`, e.target.value)}
//                       InputProps={{
//                         endAdornment: (
//                           <Typography variant="body2" color="textSecondary" sx={{ ml: 1 }}>
//                             {preferences.unitPreferences.energyUnit === 'Calories' 
//                               ? 'kcal' 
//                               : 'kJ'}
//                           </Typography>
//                         )
//                       }}
//                     />
//                   </Grid>
//                 ))}
//               </Grid>
//             </Paper>

//             {/* Unit Preferences Section */}
//             <Paper elevation={0} sx={{
//               p: 3,
//               mb: 4,
//               borderRadius: 3,
//               backgroundColor: theme.palette.background.paper
//             }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
//                 <Settings fontSize="large" color="primary" />
//                 <Typography variant="h5" sx={{ fontWeight: 600 }}>
//                   Unit Preferences
//                 </Typography>
//               </Box>

//               <Grid container spacing={3}>
//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth variant="outlined">
//                     <InputLabel>Measurement System</InputLabel>
//                     <Select
//                       value={preferences.unitPreferences.unitSystem}
//                       label="Measurement System"
//                       onChange={(e) => handleInputChange('unitPreferences.unitSystem', e.target.value)}
//                     >
//                       <MenuItem value="Metric">Metric System</MenuItem>
//                       <MenuItem value="US_Standard">US Standard</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Grid>

//                 <Grid item xs={12} md={6}>
//                   <FormControl fullWidth variant="outlined">
//                     <InputLabel>Energy Unit</InputLabel>
//                     <Select
//                       value={preferences.unitPreferences.energyUnit}
//                       label="Energy Unit"
//                       onChange={(e) => handleInputChange('unitPreferences.energyUnit', e.target.value)}
//                     >
//                       <MenuItem value="Calories">Calories (kcal)</MenuItem>
//                       <MenuItem value="Kilojoules">Kilojoules (kJ)</MenuItem>
//                     </Select>
//                   </FormControl>
//                 </Grid>
//               </Grid>
//             </Paper>

//             {/* Action Buttons */}
//             <Box sx={{
//               display: 'flex',
//               justifyContent: 'flex-end',
//               gap: 2,
//               mt: 4,
//               px: 3
//             }}>
//               <Button
//                 variant="outlined"
//                 color="secondary"
//                 size="large"
//                 onClick={handleBack}
//                 sx={{
//                   borderRadius: 2,
//                   px: 4,
//                   py: 1.5,
//                   '&:hover': { boxShadow: theme.shadows[2] }
//                 }}
//               >
//                 Cancel
//               </Button>
//               <Button
//                 type="submit"
//                 variant="contained"
//                 color="primary"
//                 size="large"
//                 startIcon={<Save />}
//                 sx={{
//                   borderRadius: 2,
//                   px: 6,
//                   py: 1.5,
//                   boxShadow: theme.shadows[2],
//                   '&:hover': {
//                     boxShadow: theme.shadows[4],
//                     transform: 'translateY(-1px)'
//                   },
//                   transition: 'all 0.3s ease'
//                 }}
//               >
//                 Save Changes
//               </Button>
//             </Box>
//           </form>
//         </CardContent>
//       </Card>

//       {/* Status Alerts */}
//       <Box sx={{ position: 'fixed', bottom: 20, right: 20, width: 300 }}>
//         {error && (
//           <Alert severity="error" sx={{ mb: 2, boxShadow: theme.shadows[4] }}>
//             {error}
//           </Alert>
//         )}
//         {success && (
//           <Alert severity="success" sx={{ boxShadow: theme.shadows[4] }}>
//             {success}
//           </Alert>
//         )}
//       </Box>
//     </Box>
//   );
// };

// export default SettingsPage;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box, Typography, Card, CardContent, Grid, Button,
  TextField, FormControl, InputLabel, Select, MenuItem,
  Checkbox, FormControlLabel, FormGroup, Divider, Alert,
  CircularProgress, Avatar, Paper, IconButton, useTheme,
  Dialog, DialogTitle, DialogContent, DialogActions
} from '@mui/material';
import {
  ArrowBack,
  Restaurant,
  FitnessCenter,
  TrackChanges,
  Straighten,
  Settings,
  Save,
  Person,
  Cake,
  Height,
  MonitorWeight,
  DirectionsWalk,
  DirectionsRun,
  FitnessCenter as FitnessCenterIcon,
  DirectionsBike,
  SportsMartialArts
} from '@mui/icons-material';
import { useAuth } from '../contexts/AuthContext';


const SettingsPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [preferences, setPreferences] = useState({
    diet: '',
    restrictions: [],
    metrics: {
      gender: '',
      weight: '',
      height: '',
      age: '',
      activity: ''
    },
    goals: {
      goal: [],
      action: []
    },
    nutritionGoals: {
      calories: '',
      protein: '',
      carbs: '',
      fat: ''
    },
    unitPreferences: {
      unitSystem: 'Metric',
      energyUnit: 'Calories'
    }
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [prevDiet, setPrevDiet] = useState('');
  const [regenerateDialog, setRegenerateDialog] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

 const DIET_OPTIONS = [
    'anything',
    'vegan',
    'pescetarian',
    'ovo_vegetarian',
    'lacto_vegetarian',
    'ovo_lacto_vegetarian'
  ];
  
   const ACTIVITY_LEVELS = [
    { 
      value: 'sedentary', 
      label: 'Sedentary (Little or no exercise)', 
      icon: <DirectionsWalk /> 
    },
    { 
      value: 'light', 
      label: 'Light Exercise (1-3 days/week)', 
      icon: <DirectionsRun /> 
    },
    { 
      value: 'moderate', 
      label: 'Moderate Exercise (3-5 days/week)', 
      icon: <FitnessCenter /> 
    },
    { 
      value: 'active', 
      label: 'Active (6-7 days/week)', 
      icon: <DirectionsBike /> 
    },
    { 
      value: 'athlete', 
      label: 'Athlete (Intense training 2x/day)', 
      icon: <SportsMartialArts /> 
    }
  ];

  useEffect(() => {
    const fetchPreferences = async () => {
      try {
        const response = await fetch('/api/preferences', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });

        if (!response.ok) throw new Error('Failed to fetch preferences');
        
        const data = await response.json();
        const processedData = {
          ...data,
          metrics: {
            ...data.metrics,
            weight: data.metrics.weight?.toString() || '',
            height: data.metrics.height?.toString() || '',
            age: data.metrics.age?.toString() || ''
          },
          nutritionGoals: {
            calories: data.nutritionGoals.calories?.toString() || '',
            protein: data.nutritionGoals.protein?.toString() || '',
            carbs: data.nutritionGoals.carbs?.toString() || '',
            fat: data.nutritionGoals.fat?.toString() || ''
          }
        };
        setPreferences(processedData);
        // Store the original diet for comparison
        setPrevDiet(data.diet || '');
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchPreferences();
  }, [user]);

  const handleInputChange = (path, value) => {
    setPreferences(prev => {
      const keys = path.split('.');
      const newPrefs = JSON.parse(JSON.stringify(prev));
      let current = newPrefs;
      
      keys.forEach((key, index) => {
        if (index === keys.length - 1) {
          current[key] = value;
        } else {
          current = current[key];
        }
      });
      return newPrefs;
    });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      // Save preferences to the database
      const response = await fetch('/api/preferences', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ preferences })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to save preferences');
      }

      // Check if diet preference has changed
      if (preferences.diet !== prevDiet) {
        setRegenerateDialog(true);
      } else {
        setSuccess('Preferences updated successfully!');
        setTimeout(() => setSuccess(''), 3000);
      }
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(''), 5000);
    }
  };
  const handleRegenerateMealPlan = async () => {
    try {
      setRegenerating(true);
      
      // Call the regenerate endpoint
      const response = await fetch('/api/mealplan/regenerate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });
  
      // Check response format before trying to parse as JSON
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        
        // Try to parse as JSON if possible
        try {
          const errorData = JSON.parse(errorText);
          throw new Error(errorData.message || 'Failed to regenerate meal plan');
        } catch (jsonError) {
          // If it's not valid JSON, use the text directly
          throw new Error(`Failed to regenerate meal plan: ${response.status} ${response.statusText}`);
        }
      }
  
      // Parse successful response
      const data = await response.json();
      console.log('Regeneration successful:', data);
  
      // Update the previous diet value
      setPrevDiet(preferences.diet);
      
      setRegenerateDialog(false);
      setSuccess('Preferences updated and meal plan regenerated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError(err.message);
      setTimeout(() => setError(''), 5000);
    } finally {
      setRegenerating(false);
    }
  };

  const handleSkipRegeneration = () => {
    // Just close the dialog and show success for preferences update
    setRegenerateDialog(false);
    setPrevDiet(preferences.diet);
    setSuccess('Preferences updated successfully!');
    setTimeout(() => setSuccess(''), 3000);
  };

  const handleBack = () => navigate(-1);

  if (loading) return (
    <Box sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: theme.palette.background.default
    }}>
      <CircularProgress size={60} thickness={4} sx={{ mb: 3, color: theme.palette.primary.main }} />
      <Typography variant="h6" color="textSecondary">
        Loading your preferences...
      </Typography>
    </Box>
  );

  return (
    <Box sx={{
      p: { xs: 2, md: 4 },
      maxWidth: 1400,
      margin: '0 auto',
      minHeight: '100vh',
      backgroundColor: theme.palette.background.default
    }}>
      {/* Header Section */}
      <Box sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        mb: 4,
        gap: 3
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <IconButton onClick={handleBack} sx={{ 
            color: 'primary.main',
            '&:hover': { backgroundColor: theme.palette.primary.light }
          }}>
            <ArrowBack fontSize="large" />
          </IconButton>
          <Typography variant="h3" sx={{
            fontWeight: 700,
            color: 'primary.main',
            fontSize: { xs: '2rem', md: '2.5rem' }
          }}>
            Account Settings
          </Typography>
        </Box>

        {/* User Profile Card */}
        <Paper elevation={3} sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          borderRadius: 4,
          backgroundColor: theme.palette.background.paper,
          minWidth: 300
        }}>
          <Avatar sx={{
            bgcolor: 'secondary.main',
            width: 56,
            height: 56,
            fontSize: '1.5rem',
            color: theme.palette.common.white
          }}>
            {user?.username?.[0]?.toUpperCase() || 'U'}
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {user?.username || 'Guest User'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {user?.email || 'guest@example.com'}
            </Typography>
          </Box>
        </Paper>
      </Box>

      {/* Main Form Content */}
      <Card sx={{
        borderRadius: 4,
        boxShadow: theme.shadows[4],
        '&:hover': { boxShadow: theme.shadows[6] },
        transition: 'box-shadow 0.3s ease'
      }}>
        <CardContent>
          <form onSubmit={handleSubmit}>
            {/* Dietary Preferences Section */}
            <Paper elevation={0} sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <Restaurant fontSize="large" color="primary" />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Dietary Preferences
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Diet Type</InputLabel>
                    <Select
                      value={preferences.diet}
                      label="Diet Type"
                      onChange={(e) => handleInputChange('diet', e.target.value)}
                      sx={{ borderRadius: 2 }}
                    >
                      {DIET_OPTIONS.map((option) => (
                        <MenuItem key={option} value={option} sx={{ py: 1.5 }}>
                          <Typography variant="body1">
                            {option.replace(/_/g, ' ')}
                          </Typography>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Paper>

            {/* Health Metrics Section */}
            <Paper elevation={0} sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <FitnessCenterIcon fontSize="large" color="primary" />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Health Metrics
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Gender</InputLabel>
                    <Select
                      value={preferences.metrics.gender}
                      label="Gender"
                      onChange={(e) => handleInputChange('metrics.gender', e.target.value)}
                    >
                      <MenuItem value="male">Male</MenuItem>
                      <MenuItem value="female">Female</MenuItem>
                      <MenuItem value="other">Other</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                {[
                  { label: 'Age', icon: <Cake />, path: 'metrics.age', unit: 'years' },
                  { label: 'Weight', icon: <MonitorWeight />, path: 'metrics.weight', unit: 'kg' },
                  { label: 'Height', icon: <Height />, path: 'metrics.height', unit: 'cm' }
                ].map((field, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <TextField
                      fullWidth
                      label={`${field.label} (${field.unit})`}
                      type="number"
                      variant="outlined"
                      value={preferences.metrics[field.path.split('.')[1]]}
                      onChange={(e) => handleInputChange(field.path, e.target.value)}
                      InputProps={{
                        startAdornment: (
                          <Box sx={{ mr: 1, color: 'text.secondary' }}>
                            {field.icon}
                          </Box>
                        )
                      }}
                    />
                  </Grid>
                ))}

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Activity Level</InputLabel>
                    <Select
                      value={preferences.metrics.activity}
                      label="Activity Level"
                      onChange={(e) => handleInputChange('metrics.activity', e.target.value)}
                    >
                      {ACTIVITY_LEVELS.map((level) => (
                        <MenuItem key={level.value} value={level.value} sx={{ py: 1.5 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            {level.icon}
                            <Typography variant="body1">
                              {level.label}
                            </Typography>
                          </Box>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Paper>

            {/* Fitness Goals Section */}
            <Paper elevation={0} sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <TrackChanges fontSize="large" color="primary" />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Fitness Goals
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormGroup>
                    {['Weight Loss', 'Muscle Gain', 'Endurance', 'Flexibility'].map((goal) => (
                      <FormControlLabel
                        key={goal}
                        control={
                          <Checkbox
                            checked={preferences.goals.goal.includes(goal)}
                            onChange={(e) => {
                              const goals = e.target.checked
                                ? [...preferences.goals.goal, goal]
                                : preferences.goals.goal.filter(g => g !== goal);
                              handleInputChange('goals.goal', goals);
                            }}
                            color="primary"
                          />
                        }
                        label={
                          <Typography variant="body1">
                            {goal}
                          </Typography>
                        }
                        sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
                      />
                    ))}
                  </FormGroup>
                </Grid>
              </Grid>
            </Paper>

            {/* Nutrition Targets Section */}
            <Paper elevation={0} sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <Straighten fontSize="large" color="primary" />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Nutrition Targets
                </Typography>
              </Box>

              <Grid container spacing={3}>
                {Object.entries(preferences.nutritionGoals).map(([key, value]) => (
                  <Grid item xs={12} sm={6} md={3} key={key}>
                    <TextField
                      fullWidth
                      label={`${key.charAt(0).toUpperCase() + key.slice(1)} (${
                        preferences.unitPreferences.energyUnit
                      })`}
                      type="number"
                      variant="outlined"
                      value={value}
                      onChange={(e) => handleInputChange(`nutritionGoals.${key}`, e.target.value)}
                      InputProps={{
                        endAdornment: (
                          <Typography variant="body2" color="textSecondary" sx={{ ml: 1 }}>
                            {preferences.unitPreferences.energyUnit === 'Calories' 
                              ? 'kcal' 
                              : 'kJ'}
                          </Typography>
                        )
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Unit Preferences Section */}
            <Paper elevation={0} sx={{
              p: 3,
              mb: 4,
              borderRadius: 3,
              backgroundColor: theme.palette.background.paper
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <Settings fontSize="large" color="primary" />
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  Unit Preferences
                </Typography>
              </Box>

              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Measurement System</InputLabel>
                    <Select
                      value={preferences.unitPreferences.unitSystem}
                      label="Measurement System"
                      onChange={(e) => handleInputChange('unitPreferences.unitSystem', e.target.value)}
                    >
                      <MenuItem value="Metric">Metric System</MenuItem>
                      <MenuItem value="US_Standard">US Standard</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel>Energy Unit</InputLabel>
                    <Select
                      value={preferences.unitPreferences.energyUnit}
                      label="Energy Unit"
                      onChange={(e) => handleInputChange('unitPreferences.energyUnit', e.target.value)}
                    >
                      <MenuItem value="Calories">Calories (kcal)</MenuItem>
                      <MenuItem value="Kilojoules">Kilojoules (kJ)</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Paper>

            {/* Action Buttons */}
            <Box sx={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              mt: 4,
              px: 3
            }}>
              <Button
                variant="outlined"
                color="secondary"
                size="large"
                onClick={handleBack}
                sx={{
                  borderRadius: 2,
                  px: 4,
                  py: 1.5,
                  '&:hover': { boxShadow: theme.shadows[2] }
                }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                startIcon={<Save />}
                sx={{
                  borderRadius: 2,
                  px: 6,
                  py: 1.5,
                  boxShadow: theme.shadows[2],
                  '&:hover': {
                    boxShadow: theme.shadows[4],
                    transform: 'translateY(-1px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Save Changes
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>

      {/* Regenerate Meal Plan Dialog */}
      <Dialog 
        open={regenerateDialog} 
        onClose={handleSkipRegeneration}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 600 }}>
          Update Meal Plan?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            You've changed your dietary preference from <strong>{prevDiet.replace(/_/g, ' ')}</strong> to <strong>{preferences.diet.replace(/_/g, ' ')}</strong>. 
            Would you like to regenerate your meal plan based on this new preference?
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={handleSkipRegeneration} 
            color="secondary"
            variant="outlined"
            disabled={regenerating}
          >
            No, Keep Current Plan
          </Button>
          <Button 
            onClick={handleRegenerateMealPlan} 
            color="primary"
            variant="contained"
            disabled={regenerating}
            startIcon={regenerating ? <CircularProgress size={20} /> : null}
          >
            {regenerating ? 'Generating...' : 'Yes, Update Meal Plan'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Alerts */}
      <Box sx={{ position: 'fixed', bottom: 20, right: 20, width: 300 }}>
        {error && (
          <Alert severity="error" sx={{ mb: 2, boxShadow: theme.shadows[4] }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" sx={{ boxShadow: theme.shadows[4] }}>
            {success}
          </Alert>
        )}
      </Box>
    </Box>
  );
};

export default SettingsPage;