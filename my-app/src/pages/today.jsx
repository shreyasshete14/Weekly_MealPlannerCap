// import React from 'react';
// import {
//   Today,
//   MenuBook,
//   ShoppingCart,
//   Settings,
//   Person,
//   Logout,
//   RestaurantMenu,
//   FavoriteBorder,
//   AccessTime,
// } from '@mui/icons-material';
// import { Link } from 'react-router-dom';
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   AppBar,
//   Toolbar,
//   List,
//   ListItem,
//   ListItemText,
//   ListItemButton,
//   ListItemIcon,
//   Avatar,
//   Chip,
//   CardMedia,
// } from '@mui/material';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { Doughnut } from 'react-chartjs-2';
// import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// ChartJS.register(ArcElement, Tooltip, Legend);

// const theme = createTheme({
//   palette: {
//     primary: { main: '#5e548e' },
//     secondary: { main: '#cc6b49' },
//     accent: '#a2d2ff',
//     background: '#f8f9fa',
//     text: {
//       primary: '#2d2d2d',
//       secondary: '#5e548e'
//     }
//   },
//   typography: {
//     fontFamily: "'Inter', sans-serif",
//     h6: { fontWeight: 600 },
//     body2: { color: '#6c757d' }
//   },
//   components: {
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: 12,
//           transition: 'transform 0.3s ease',
//           '&:hover': { transform: 'translateY(-4px)' }
//         }
//       }

//     }

//   }
// });

// const TodayMeals = () => {
//   const meals = [
//     { 
//       row: 0,
//       col: 0,
//       name: "Pancakes", 
//       calories: 350, 
//       time: "10 min",
//       img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=400",
//       type: "Breakfast"
//     },
//     { 
//       row: 1,
//       col: 1,
//       name: "Grilled Chicken", 
//       calories: 500, 
//       time: "25 min",
//       img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400",
//       type: "Lunch"
//     },
//     { 
//       row: 2,
//       col: 2,
//       name: "Veg Stir Fry", 
//       calories: 400, 
//       time: "20 min",
//       img: "https://images.unsplash.com/photo-1550547660-9455f9344f7f?auto=format&fit=crop&w=400",
//       type: "Dinner"
//     }
//   ];

//   const nutritionData = {
//     labels: ['Calories', 'Protein', 'Carbs'],
//     datasets: [{
//       data: [1250, 45, 150],
//       backgroundColor: ['#5e548e', '#cc6b49', '#a2d2ff'],
//       borderWidth: 0
//     }]
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
//         {/* Sidebar */}
//         <Box sx={{
//                   width: { xs: '100%', md: '200px' }, // Fixed width for sidebar
//                   height: '100vh',
//                   p: 3,
//                   bgcolor: 'primary.main',
//                   position: 'fixed', // Fixed positioning
//                   left: 0,
//                   top: 0,
//                   overflowY: 'auto', // Enable scrolling
//                   zIndex: 1000, // Ensure sidebar is above other content
//                   '&::-webkit-scrollbar': {
//                     width: '6px',
//                   },
//                   '&::-webkit-scrollbar-thumb': {
//                     backgroundColor: 'secondary.main',
//                     borderRadius: '3px',
//                   },
//                   '&:before': {
//                     content: '""',
//                     position: 'absolute',
//                     top: 0,
//                     left: 0,
//                     width: '4px',
//                     height: '100%',
//                     bgcolor: 'secondary.main',
//                     zIndex: 1
//                   }
//                 }}>
//                   {/* Sidebar content */}
//                   <Box sx={{ 
//                     display: 'flex', 
//                     flexDirection: 'column',
//                     height: 'calc(100vh - 48px)', // Account for padding
//                     overflowY: 'auto',
//                   }}>
//                     {/* Logo Section */}
//                     <Box sx={{ 
//                       display: 'flex', 
//                       alignItems: 'center', 
//                       mb: 4,
//                       position: 'relative',
//                       transition: 'left 0.3s ease',
//                     }}>
//                       <RestaurantMenu sx={{ 
//                         fontSize: 40,
//                         color: 'secondary.main',
//                         mr: 2,
//                       }} />
//                       <Typography variant="h6" sx={{ 
//                         color: 'white', 
//                         fontWeight: 700,
//                         display: { xs: 'none', md: 'block' } // Hide text on mobile
//                       }}>
//                         NutriPlan
//                       </Typography>
//                     </Box>

//                     {/* Navigation Menu */}
//                     <List sx={{ flexGrow: 1 }}>
//                       {[
//                         { text: 'Meal Plan', icon: <Today />, path: '/about' },
//                          { text: 'Recipes', icon: <MenuBook />, path: '/Today' },
//                       { text: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
//                       { text: 'Settings', icon: <Settings />, path: '/settings' }
//                       ].map((item) => (
//                         <ListItem 
//                           key={item.text}
//                           disablePadding
//                           sx={{ 
//                             mb: 1,
//                             '&:hover:before': { 
//                               width: '100%',
//                               backgroundColor: 'rgba(255,255,255,0.1)' 
//                             }
//                           }}
//                         >
//                           <ListItemButton
//                           component={Link}
//                           to="/about"
//                             sx={{
//                               py: 1.5,
//                               px: 2,
//                               borderRadius: 2,
//                               transition: 'all 0.3s ease',
//                             }}
//                           >
//                             <ListItemIcon sx={{ 
//                               minWidth: '40px',
//                               color: 'rgba(255,255,255,0.7)',
//                             }}>
//                               {item.icon}
//                             </ListItemIcon>
//                             <ListItemText 
//                               primary={item.text} 
//                               primaryTypographyProps={{ 
//                                 sx: { 
//                                   color: 'rgba(255,255,255,0.9)',
//                                   fontWeight: 500,
//                                   display: { xs: 'none', md: 'block' } // Hide text on mobile
//                                 } 
//                               }} 
//                             />
//                           </ListItemButton>
//                         </ListItem>
//                       ))}
//                     </List>

//                     {/* Profile Section */}
//                     <Box sx={{ 
//                       pt: 2,
//                       borderTop: '1px solid rgba(255,255,255,0.1)',
//                       mt: 'auto' // Push to bottom
//                     }}>
//                       <Box sx={{ 
//                         display: 'flex', 
//                         alignItems: 'center', 
//                         p: 2,
//                         borderRadius: 2,
//                       }}>
//                         <Avatar sx={{ 
//                           bgcolor: 'secondary.main', 
//                           width: 40, 
//                           height: 40,
//                           mr: 2,
//                         }}>
//                           <Person />
//                         </Avatar>
//                         <Box sx={{ display: { xs: 'none', md: 'block' }}}>
//                           <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
//                             John Doe
//                           </Typography>
//                           <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
//                             Premium Member
//                           </Typography>
//                         </Box>
//                       </Box>
//                     </Box>
//                   </Box>
//                 </Box>
//         {/* Main Content */}
//         <Box sx={{ 
//           flexGrow: 1, 
//           ml: { xs: 0, md: '280px' }, 
//           p: 3,
//           overflowY: 'auto',
//           height: '100vh'
//         }}>
//           {/* Header */}
//           <AppBar position="static" color="transparent" elevation={0} sx={{ 
//             bgcolor: 'white', 
//             borderRadius: 3,
//             boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
//             mb: 3
//           }}>
//             <Toolbar>
//               <Typography variant="h6" sx={{ 
//                 flexGrow: 1, 
//                 fontWeight: 600, 
//                 color: 'primary.main' 
//               }}>
//                 Today's Meals
//               </Typography>
//               <Button startIcon={<Logout />} sx={{ color: 'text.secondary' }}>
//                 Sign Out
//               </Button>
//             </Toolbar>
//           </AppBar>

//           {/* 3x3 Grid Layout */}
//           <Grid container spacing={3} sx={{ height: '80vh' }}>
//             {[0, 1, 2].map((row) => (
//               <Grid container item xs={12} spacing={3} key={row} sx={{ flexGrow: 1 }}>
//                 {[0, 1, 2].map((col) => {
//                   const isDiagonal = row === col;
//                   const isNutritionChart = row === 0 && col === 2;

//                   return (
//                     <Grid item xs={4} key={`${row}-${col}`} sx={{ height: '100%' }}>
//                       {isNutritionChart ? (
//                         // Nutrition Chart Card
//                         <Card sx={{ height: '100%', bgcolor: 'white' }}>
//                           <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//                             <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
//                               Nutrition Overview
//                             </Typography>
//                             <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
//                               <Doughnut 
//                                 data={nutritionData}
//                                 options={{
//                                   plugins: {
//                                     legend: { position: 'bottom' },
//                                     tooltip: { enabled: false }
//                                   }
//                                 }}
//                               />
//                             </Box>
//                           </CardContent>
//                         </Card>
//                       ) : isDiagonal ? (
//                         // Meal Card
//                         meals.map((meal) => (
//                           meal.row === row && meal.col === col && (
//                             <Card key={`${row}-${col}`} sx={{ height: '100%', bgcolor: 'white' }}>
//                               <CardMedia
//                                 component="img"
//                                 height="200"
//                                 image={meal.img}
//                                 alt={meal.name}
//                                 sx={{ borderBottom: '3px solid', borderColor: 'secondary.main' }}
//                               />
//                               <CardContent>
//                                 <Chip 
//                                   label={meal.type}
//                                   sx={{ 
//                                     bgcolor: 'secondary.main', 
//                                     color: 'white', 
//                                     mb: 2,
//                                     fontSize: '0.875rem',
//                                     fontWeight: 500
//                                   }}
//                                 />
//                                 <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 600 }}>
//                                   {meal.name}
//                                 </Typography>
//                                 <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
//                                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                     <AccessTime fontSize="small" />
//                                     <Typography variant="body2">{meal.time}</Typography>
//                                   </Box>
//                                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
//                                     <FavoriteBorder fontSize="small" />
//                                     <Typography variant="body2">{meal.calories} kcal</Typography>
//                                   </Box>
//                                 </Box>
//                                 <Button 
//                                   fullWidth 
//                                   variant="contained" 
//                                   sx={{ 
//                                     bgcolor: 'primary.main', 
//                                     color: 'white',
//                                     '&:hover': { bgcolor: '#4a406e' }
//                                   }}
//                                 >
//                                   View Details
//                                 </Button>
//                               </CardContent>
//                             </Card>
//                           )
//                         ))
//                       ) : (
//                         // Empty cell
//                         <div style={{ height: '100%' }} />
//                       )}
//                     </Grid>
//                   );
//                 })}
//               </Grid>
//             ))}
//           </Grid>
//         </Box>
//       </Box>
//     </ThemeProvider>
//   );
// };

// export default TodayMeals;



// import React, { useEffect, useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import {
//   Box, Grid, Card, CardContent, Typography, Button,
//   CircularProgress, Alert, Chip, CardMedia, Divider
// } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import { Today, RestaurantMenu } from '@mui/icons-material';

// const TodayMeals = () => {
//   const { user } = useAuth();
//   const navigate = useNavigate();
//   const [state, setState] = useState({
//     meals: null,
//     loading: true,
//     error: null,
//     todayMeals: null
//   });

//   const getCurrentDateString = () => {
//     const today = new Date();
//     return today.toISOString().split('T')[0];
//   };

//   const fetchTodayMeals = async () => {
//     try {
//       setState(prev => ({ ...prev, loading: true, error: null }));

//       const response = await fetch('http://localhost:5000/api/mealplan', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!response.ok) {
//         throw new Error('Failed to fetch meal plan: ' + await response.text());
//       }

//       const mealPlan = await response.json();
//       const currentDate = getCurrentDateString();

//       // Find today's meals
//       const today = mealPlan.find(day => day.date === currentDate);

//       setState(prev => ({
//         ...prev,
//         meals: mealPlan,
//         todayMeals: today,
//         loading: false
//       }));

//     } catch (err) {
//       setState(prev => ({
//         ...prev,
//         loading: false,
//         error: err.message || 'Failed to load meals'
//       }));
//     }
//   };

//   useEffect(() => {
//     fetchTodayMeals();
//   }, []);

//   if (state.loading) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
//         <CircularProgress size={60} />
//       </Box>
//     );
//   }

//   if (state.error) {
//     return (
//       <Box sx={{ p: 3 }}>
//         <Alert severity="error" sx={{ mb: 2 }}>
//           Error: {state.error}
//         </Alert>
//         <Button variant="contained" onClick={fetchTodayMeals}>
//           Try Again
//         </Button>
//       </Box>
//     );
//   }

//   if (!state.todayMeals) {
//     return (
//       <Box sx={{ p: 3, textAlign: 'center' }}>
//         <RestaurantMenu sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
//         <Typography variant="h5" gutterBottom>
//           No meals planned for today
//         </Typography>
//         <Button variant="contained" onClick={() => navigate('/dashboard')}>
//           Go to Dashboard
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: 3 }}>
//       <Box sx={{ mb: 4, textAlign: 'center' }}>
//         <Today sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
//         <Typography variant="h4" gutterBottom>
//           Today's Meals
//         </Typography>
//         <Typography variant="subtitle1" color="text.secondary">
//           {state.todayMeals.date} • {state.todayMeals.day}
//         </Typography>
//       </Box>

//       <Grid container spacing={3}>
//         {Object.entries(state.todayMeals.meals).map(([mealType, meal]) => (
//           <Grid item xs={12} md={4} key={mealType}>
//             <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
//               <CardMedia
//                 component="img"
//                 height="200"
//                 image={meal.img}
//                 alt={meal.name}
//                 sx={{ objectFit: 'cover' }}
//               />
//               <CardContent sx={{ flexGrow: 1 }}>
//                 <Chip
//                   label={mealType}
//                   color="primary"
//                   sx={{ mb: 2, textTransform: 'capitalize' }}
//                 />
//                 <Typography variant="h5" gutterBottom>
//                   {meal.name}
//                 </Typography>

//                 <Divider sx={{ my: 2 }} />

//                 <Grid container spacing={1} sx={{ mb: 2 }}>
//                   <Grid item xs={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Calories
//                     </Typography>
//                     <Typography variant="body1">
//                       {meal.calories} kcal
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={6}>
//                     <Typography variant="body2" color="text.secondary">
//                       Cooking Time
//                     </Typography>
//                     <Typography variant="body1">
//                       {meal.time} mins
//                     </Typography>
//                   </Grid>
//                   <Grid item xs={12} sx={{ mt: 1 }}>
//                     <Typography variant="body2" color="text.secondary">
//                       Cuisine Region
//                     </Typography>
//                     <Typography variant="body1">
//                       {meal.region}
//                     </Typography>
//                   </Grid>
//                 </Grid>

//                 <Button
//                   fullWidth
//                   variant="contained"
//                   onClick={() => navigate(`/recipes/${meal.recipeId}`, {
//                     state: {
//                       mealData: {
//                         ...meal,
//                         recipeId: meal.recipeId // Make sure recipeId is included
//                       }
//                     }
//                   })}
//                 >
//                   View Recipe Details
//                 </Button>
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//     </Box>
//   );
// };

// export default TodayMeals;

import React, { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box, Grid, Card, CardContent, Typography, Button, IconButton,
  CircularProgress, Alert, Chip, CardMedia, Divider, Container,
  Avatar, Tab, Tabs, Paper, alpha, useTheme, useMediaQuery,
  AppBar, Toolbar, LinearProgress, Badge
} from '@mui/material';
import {
  Today, RestaurantMenu, ShoppingCart, Settings, Logout, Menu,
  LocalDining, AccessTime, Public, ArrowBack, FitnessCenter,
  LocalFireDepartment, Grain, Opacity, MenuBook
} from '@mui/icons-material';

import { styled } from '@mui/material/styles';

// Enhanced styled components matching Dashboard
const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: 12,
    top: 12,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: '0 6px',
    backgroundColor: theme.palette.success.main,
    color: theme.palette.common.white,
    fontWeight: 'bold',
    boxShadow: theme.shadows[2]
  }
}));



const MealCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[10]
  },
  borderRadius: 12,
  overflow: 'hidden'
}));

const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
  height: 220,
  transition: 'transform 0.6s',
  '&:hover': {
    transform: 'scale(1.05)'
  }
}));

const MealTypeChip = styled(Chip)(({ theme, mealtype }) => {
  const colors = {
    breakfast: theme.palette.info.main,
    lunch: theme.palette.warning.main,
    dinner: theme.palette.secondary.main
  };
  
  return {
    fontWeight: 600,
    color: theme.palette.getContrastText(colors[mealtype] || theme.palette.primary.main),
    backgroundColor: colors[mealtype] || theme.palette.primary.main,
    padding: theme.spacing(0.5, 1),
    '& .MuiChip-label': {
      padding: theme.spacing(0.5, 1),
    }
  };
});

const MealInfoItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  marginBottom: theme.spacing(1),
  '& .MuiSvgIcon-root': {
    marginRight: theme.spacing(1),
    color: theme.palette.text.secondary,
    fontSize: '1.2rem'
  },
  '& .MuiTypography-root': {
    fontWeight: 500
  }
}));

const NavTab = styled(Tab)(({ theme }) => ({
  minHeight: 60,
  justifyContent: 'flex-start',
  borderRadius: theme.spacing(1),
  marginBottom: theme.spacing(0.5),
  paddingLeft: theme.spacing(2),
  '&.Mui-selected': {
    color: theme.palette.primary.main,
    backgroundColor: alpha(theme.palette.primary.main, 0.08),
    fontWeight: 600
  },
  '&:hover': {
    backgroundColor: alpha(theme.palette.action.hover, 0.8)
  },
  transition: 'background-color 0.3s ease'
}));

const UserCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: theme.spacing(2),
  backgroundColor: alpha(theme.palette.background.paper, 0.9),
  boxShadow: theme.shadows[3],
  marginTop: theme.spacing(4)
}));

const NutrientCircle = styled(Box)(({ theme, value, color }) => ({
  position: 'relative',
  width: 80,
  height: 80,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto'
}));

// Custom circular progress component with label
const CircularProgressWithLabel = ({ value, color, label, icon, max = 100 }) => {
  const normalizedValue = Math.min((value / max) * 100, 100);
  const theme = useTheme();
  
  return (
    <Box sx={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
      <Box sx={{ position: 'relative' }}>
        <CircularProgress
          variant="determinate"
          value={100}
          size={80}
          thickness={4}
          sx={{ color: alpha(theme.palette.grey[300], 0.5), position: 'absolute' }}
        />
        <CircularProgress
          variant="determinate"
          value={normalizedValue}
          size={80}
          thickness={4}
          sx={{ color }}
        />
        <Box
          sx={{
            top: 0,
            left: 0,
            bottom: 0,
            right: 0,
            position: 'absolute',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
          }}
        >
          {icon}
          <Typography variant="body2" component="div" color="text.secondary" sx={{ fontWeight: 600 }}>
            {value}
          </Typography>
        </Box>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
        {label}
      </Typography>
    </Box>
  );
};

const TodayMeals = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [state, setState] = useState({
    meals: null,
    loading: true,
    error: null,
    todayMeals: null,
    mealDetails: {},
    sidebarOpen: !isMobile,
    activeTab: '/today'
  });

  const getCurrentDateString = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  const fetchTodayMeals = async () => {
    try {
      setState(prev => ({ ...prev, loading: true, error: null }));

      const response = await fetch('/api/mealplan', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      if (!response.ok) {
        throw new Error('Failed to fetch meal plan: ' + await response.text());
      }

      const mealPlan = await response.json();
      const currentDate = getCurrentDateString();

      // Find today's meals
      const today = mealPlan.find(day => day.date === currentDate);

      setState(prev => ({
        ...prev,
        meals: mealPlan,
        todayMeals: today,
        loading: false
      }));

      // Fetch detailed nutritional info for each meal
      if (today) {
        fetchMealDetails(today.meals);
      }

    } catch (err) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.message || 'Failed to load meals'
      }));
    }
  };

  const fetchMealDetails = async (meals) => {
    try {
      const mealDetailsObj = {};
      
      for (const [type, meal] of Object.entries(meals)) {
        if (meal.recipeId) {
          const response = await fetch(`/external-api/search-recipe/${meal.recipeId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
          });
          
          if (response.ok) {
            const detailData = await response.json();
            mealDetailsObj[type] = detailData;
          }
        }
      }
      
      setState(prev => ({
        ...prev,
        mealDetails: mealDetailsObj
      }));
      
    } catch (error) {
      console.error("Error fetching meal details:", error);
    }
  };

  const toggleSidebar = () => {
    setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  useEffect(() => {
    fetchTodayMeals();
  }, []);

  if (state.loading) {
    return (
      <Box sx={{ 
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        bgcolor: 'background.default'
      }}>
        <CircularProgress size={60} thickness={4} color="primary" />
        <Typography variant="h6" color="text.secondary" sx={{ mt: 3 }}>
          Loading today's meals...
        </Typography>
        <Box sx={{ width: '300px', mt: 3 }}>
          <LinearProgress color="secondary" />
        </Box>
      </Box>
    );
  }

  if (state.error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
          Error: {state.error}
        </Alert>
        <Button variant="contained" onClick={fetchTodayMeals} sx={{ borderRadius: 8 }}>
          Try Again
        </Button>
      </Box>
    );
  }

  if (!state.todayMeals) {
    return (
      <Box sx={{ p: 3, textAlign: 'center', height: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <RestaurantMenu sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            No meals planned for today
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
            It looks like there are no meals scheduled for today. Would you like to check your weekly meal plan or create a new meal plan?
          </Typography>
          <Button 
            variant="contained" 
            onClick={() => navigate('/dashboard')}
            sx={{ borderRadius: 8, px: 4, py: 1.2, mr: 2 }}
          >
            Go to Meal Plan
          </Button>
        </motion.div>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <AnimatePresence>
        {state.sidebarOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            style={{
              width: '280px',
              position: 'fixed',
              height: '100vh',
              zIndex: 1200,
              backgroundColor: theme.palette.background.paper,
              boxShadow: theme.shadows[3],
              overflowY: 'auto'
            }}
          >
            <Box sx={{ p: 3 }}>
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                mb: 4,
                p: 1,
                borderRadius: 2,
                bgcolor: alpha(theme.palette.primary.main, 0.08)
              }}>
                <RestaurantMenu 
                  sx={{ 
                    fontSize: 40, 
                    color: 'primary.main', 
                    mr: 2,
                    animation: 'pulse 2s infinite ease-in-out',
                    '@keyframes pulse': {
                      '0%': { opacity: 0.7 },
                      '50%': { opacity: 1 },
                      '100%': { opacity: 0.7 }
                    }
                  }} 
                />
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  NutriPlan
                </Typography>
              </Box>

              <Divider sx={{ mb: 3 }} />

              <Tabs
                value={state.activeTab}
                orientation="vertical"
                sx={{
                  '& .MuiTabs-indicator': {
                    display: 'none'
                  }
                }}
              >
                {[
                  { label: 'Meal Plan', icon: <Today />, path: '/dashboard' },
                  { label: 'Today Meal', icon: <MenuBook />, path: '/today' },
                  { label: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
                  { label: 'Settings', icon: <Settings />, path: '/settings' },
                ].map((tab) => (
                  <NavTab
                    key={tab.path}
                    component={Link}
                    to={tab.path}
                    value={tab.path}
                    icon={tab.icon}
                    iconPosition="start"
                    label={tab.label}
                    onClick={() => setState(prev => ({ ...prev, activeTab: tab.path }))}
                  />
                ))}
              </Tabs>

              <Divider sx={{ my: 3 }} />

              <UserCard elevation={4}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar 
                    sx={{ 
                      bgcolor: 'primary.main', 
                      mr: 2, 
                      width: 52, 
                      height: 52,
                      boxShadow: 2
                    }}
                  >
                    {user?.email?.[0].toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {user?.username || 'Guest User'}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {user?.email || 'guest@example.com'}
                    </Typography>
                  </Box>
                </Box>
                <Button
                  fullWidth
                  startIcon={<Logout />}
                  onClick={handleLogout}
                  variant="contained"
                  color="error"
                  sx={{ 
                    borderRadius: 2,
                    mt: 1,
                    py: 1,
                    fontWeight: 600
                  }}
                >
                  Sign Out
                </Button>
              </UserCard>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      <Box sx={{
        flexGrow: 1,
        marginLeft: { md: state.sidebarOpen ? '280px' : 0 },
        transition: 'margin 0.3s ease',
        width: { md: state.sidebarOpen ? 'calc(100% - 280px)' : '100%' }
      }}>
        {/* App Bar */}
        <AppBar 
          position="static" 
          color="default" 
          elevation={0}
          sx={{
            borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
            backdropFilter: 'blur(20px)',
            backgroundColor: alpha(theme.palette.background.paper, 0.9),
          }}
        >
          <Toolbar sx={{ minHeight: 80 }}>
            <IconButton 
              onClick={toggleSidebar} 
              sx={{ 
                mr: 2, 
                color: 'text.primary',
                bgcolor: alpha(theme.palette.primary.main, 0.08),
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, 0.12)
                },
                borderRadius: 2
              }}
            >
              <Menu />
            </IconButton>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton 
                onClick={() => navigate('/dashboard')}
                sx={{ mr: 2, color: 'primary.main' }}
              >
                <ArrowBack />
              </IconButton>
              <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main' }}>
                Today's Meals
              </Typography>
            </Box>
            <Box sx={{ flexGrow: 1 }} />
            <Chip 
              icon={<Today />}
              label={new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
              color="primary"
              variant="outlined"
              sx={{ borderRadius: 4, px: 1, fontWeight: 500 }}
            />
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4 }}>
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Box sx={{ mb: 4, textAlign: 'center' }}>
                <Typography variant="h4" gutterBottom fontWeight={600}>
                  <Today sx={{ verticalAlign: 'middle', mr: 1 }} />
                  Today's Nutrition Plan
                </Typography>
                <Typography variant="subtitle1" color="text.secondary">
                  {state.todayMeals.date} • {state.todayMeals.day}
                </Typography>
                <Divider sx={{ mt: 3, mb: 5, width: '60%', mx: 'auto' }} />
              </Box>

              <Grid container spacing={4}>
                {Object.entries(state.todayMeals.meals).map(([mealType, meal], index) => {
                  const mealDetail = state.mealDetails[mealType] || {};
                  
                  return (
                    <Grid item xs={12} md={4} key={mealType}>
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <MealCard>
                          <Box sx={{ position: 'relative' }}>
                            <StyledBadge badgeContent={
                              mealType === 'breakfast' ? 'AM' : 
                              mealType === 'lunch' ? 'NOON' : 'PM'
                            }>
                              <StyledCardMedia
                                component="img"
                                image={meal.img}
                                alt={meal.name}
                              />
                            </StyledBadge>
                            <Box sx={{ 
                              position: 'absolute', 
                              top: 16, 
                              left: 16,
                              zIndex: 2
                            }}>
                              <MealTypeChip 
                                label={mealType.charAt(0).toUpperCase() + mealType.slice(1)} 
                                mealtype={mealType}
                                size="medium"
                              />
                            </Box>
                          </Box>

                          <CardContent sx={{ p: 3 }}>
                            <Typography 
                              variant="h5" 
                              gutterBottom 
                              sx={{ 
                                fontWeight: 600,
                                mb: 2
                              }}
                            >
                              {meal.name}
                            </Typography>
                            
                            <Divider sx={{ mb: 3 }} />
                            
                            {/* Nutrition Circles */}
                            <Grid container spacing={2} sx={{ mb: 3, justifyContent: 'center' }}>
                              <Grid item xs={6} sm={3}>
                                <CircularProgressWithLabel
                                  value={parseInt(meal.calories || mealDetail.Calories || 0)}
                                  color={theme.palette.error.main}
                                  label="Calories"
                                  max={800}
                                  icon={<LocalFireDepartment color="error" />}
                                />
                              </Grid>
                              <Grid item xs={6} sm={3}>
                                <CircularProgressWithLabel
                                  value={parseFloat(mealDetail['Protein (g)'] || 0).toFixed(1)}
                                  color={theme.palette.primary.main}
                                  label="Protein"
                                  max={50}
                                  icon={<FitnessCenter color="primary" />}
                                />
                              </Grid>
                              <Grid item xs={6} sm={3}>
                                <CircularProgressWithLabel
                                  value={parseFloat(mealDetail['Carbohydrate, by difference (g)'] || 0).toFixed(1)}
                                  color={theme.palette.warning.main}
                                  label="Carbs"
                                  max={100}
                                  icon={<Grain color="warning" />}
                                />
                              </Grid>
                              <Grid item xs={6} sm={3}>
                                <CircularProgressWithLabel
                                  value={parseFloat(mealDetail['Total lipid (fat) (g)'] || 0).toFixed(1)}
                                  color={theme.palette.info.main}
                                  label="Fat"
                                  max={30}
                                  icon={<Opacity color="info" />}
                                />
                              </Grid>
                            </Grid>
                            
                            <Divider sx={{ mb: 3 }} />
                            
                            {/* Detail items */}
                            <Grid container spacing={1} sx={{ mb: 3 }}>
                              <Grid item xs={6}>
                                <MealInfoItem>
                                  <AccessTime fontSize="small" />
                                  <Typography variant="body2">
                                    {meal.time} mins
                                  </Typography>
                                </MealInfoItem>
                              </Grid>
                              <Grid item xs={6}>
                                <MealInfoItem>
                                  <Public fontSize="small" />
                                  <Typography variant="body2">
                                    {meal.region}
                                  </Typography>
                                </MealInfoItem>
                              </Grid>
                              {mealDetail.servings && (
                                <Grid item xs={12}>
                                  <MealInfoItem>
                                    <RestaurantMenu fontSize="small" />
                                    <Typography variant="body2">
                                      {mealDetail.servings} servings
                                    </Typography>
                                  </MealInfoItem>
                                </Grid>
                              )}
                            </Grid>
                            
                            <Button
                              fullWidth
                              variant="contained"
                              onClick={() => navigate(`/recipes/${meal.recipeId}`, {
                                state: {
                                  mealData: {
                                    ...meal,
                                    recipeId: meal.recipeId
                                  }
                                }
                              })}
                              sx={{ 
                                borderRadius: 8, 
                                py: 1.2,
                                fontWeight: 600,
                                boxShadow: theme.shadows[4],
                                position: 'relative',
                                overflow: 'hidden',
                                '&::after': {
                                  content: '""',
                                  position: 'absolute',
                                  top: 0,
                                  left: 0,
                                  width: '100%',
                                  height: '100%',
                                  background: 'linear-gradient(120deg, transparent, rgba(255,255,255,0.2), transparent)',
                                  transform: 'translateX(-100%)',
                                  transition: 'transform 0.4s ease',
                                },
                                '&:hover::after': {
                                  transform: 'translateX(100%)'
                                }
                              }}
                            >
                              View Recipe Details
                            </Button>
                          </CardContent>
                        </MealCard>
                      </motion.div>
                    </Grid>
                  );
                })}
              </Grid>
              
              {/* Summary Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <Card sx={{ mt: 5, borderRadius: 3, overflow: 'hidden' }}>
                  <Box sx={{ bgcolor: alpha(theme.palette.primary.main, 0.08), p: 3 }}>
                    <Typography variant="h6" fontWeight={600}>
                      Daily Nutrition Summary
                    </Typography>
                  </Box>
                  <CardContent>
                    <Grid container spacing={3} justifyContent="center">
                      <Grid item xs={12} md={8}>
                        <Grid container spacing={3}>
                          {/* Calculate total nutrition values */}
                          <Grid item xs={6} sm={3}>
                            <CircularProgressWithLabel
                              value={Object.values(state.todayMeals.meals).reduce(
                                (sum, meal) => sum + parseInt(meal.calories || 0), 0
                              )}
                              color={theme.palette.error.main}
                              label="Total Calories"
                              max={2000}
                              icon={<LocalFireDepartment color="error" />}
                            />
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <CircularProgressWithLabel
                              value={Object.keys(state.mealDetails).reduce(
                                (sum, type) => sum + parseFloat(state.mealDetails[type]['Protein (g)'] || 0), 0
                              ).toFixed(1)}
                              color={theme.palette.primary.main}
                              label="Total Protein"
                              max={120}
                              icon={<FitnessCenter color="primary" />}
                            />
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <CircularProgressWithLabel
                              value={Object.keys(state.mealDetails).reduce(
                                (sum, type) => sum + parseFloat(state.mealDetails[type]['Carbohydrate, by difference (g)'] || 0), 0
                              ).toFixed(1)}
                              color={theme.palette.warning.main}
                              label="Total Carbs"
                              max={250}
                              icon={<Grain color="warning" />}
                            />
                          </Grid>
                          <Grid item xs={6} sm={3}>
                            <CircularProgressWithLabel
                              value={Object.keys(state.mealDetails).reduce(
                                (sum, type) => sum + parseFloat(state.mealDetails[type]['Total lipid (fat) (g)'] || 0), 0
                              ).toFixed(1)}
                              color={theme.palette.info.main}
                              label="Total Fat"
                              max={65}
                              icon={<Opacity color="info" />}
                            />
                          </Grid>
                        </Grid>
                      </Grid>
                      <Grid item xs={12} md={4}>
                        <Box sx={{ p: 2, textAlign: 'center' }}>
                          <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
                            Day Progress
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            Balance your meals throughout the day for optimal nutrition
                          </Typography>
                          <Button 
                            variant="outlined"
                            onClick={() => navigate('/dashboard')}
                            startIcon={<Today />}
                            sx={{ borderRadius: 8, px: 3 }}
                          >
                            View Weekly Plan
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </Container>
      </Box>
    </Box>
  );
};

export default TodayMeals;