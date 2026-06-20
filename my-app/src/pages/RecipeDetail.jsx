// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate, useLocation } from 'react-router-dom';
// import {
//   Box, Typography, Button, Card, CardMedia, Chip,
//   List, ListItem, ListItemText, Divider, CircularProgress,
//   Alert, Stack
// } from '@mui/material';
// import { ArrowBack } from '@mui/icons-material';

// const RecipeDetail = () => {
//   const { recipeId } = useParams();
//   const navigate = useNavigate();
//   const location = useLocation();
  
//   // Access mealData from location state (passed from TodayMeals)
//   const [state, setState] = useState({
//     loading: true,
//     error: null,
//     steps: [],
//     recipeData: location.state?.mealData || null
//   });

//   useEffect(() => {
//     const fetchInstructions = async () => {
//       try {
//         setState(prev => ({ ...prev, loading: true, error: null }));
        
//         // If recipeId is not in URL params, try to get it from the state
//         const actualRecipeId = recipeId || state.recipeData?.recipeId;
        
//         if (!actualRecipeId) {
//           throw new Error('Recipe ID not found');
//         }
        
//         console.log('Fetching instructions for recipe:', actualRecipeId);
        
//         const response = await fetch(
//           `/external-api/instructions/${actualRecipeId}`
//         );
        
//         if (!response.ok) {
//           const errorText = await response.text();
//           throw new Error(`Failed to fetch instructions: ${errorText}`);
//         }
        
//         const data = await response.json();
//         console.log('Received instruction data:', data);
        
//         setState(prev => ({
//           ...prev,
//           loading: false,
//           steps: data.steps || []
//         }));
//       } catch (err) {
//         console.error('Error fetching recipe instructions:', err);
//         setState(prev => ({
//           ...prev,
//           loading: false,
//           error: err.message
//         }));
//       }
//     };

//     fetchInstructions();
//   }, [recipeId, state.recipeData?.recipeId]);

//   // If no recipe data and not loading, show error
//   if (!state.loading && !state.recipeData && !state.error) {
//     return (
//       <Box sx={{ p: 3 }}>
//         <Button startIcon={<ArrowBack />} onClick={() => navigate('/today')} sx={{ mb: 3 }}>
//           Back to Today's Meals
//         </Button>
//         <Alert severity="error">
//           Recipe information not found. Please go back and try again.
//         </Alert>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ p: 3, maxWidth: 800, margin: '0 auto' }}>
//       <Button
//         startIcon={<ArrowBack />}
//         onClick={() => navigate('/today')}
//         sx={{ mb: 3 }}
//       >
//         Back to Today's Meals
//       </Button>

//       {state.recipeData && (
//         <Card sx={{ mb: 3 }}>
//           <CardMedia
//             component="img"
//             height="400"
//             image={state.recipeData.img}
//             alt={state.recipeData.name}
//             sx={{ objectFit: 'cover' }}
//           />
//           <Box sx={{ p: 3 }}>
//             <Typography variant="h4" gutterBottom>
//               {state.recipeData.name}
//             </Typography>
            
//             <Stack direction="row" spacing={2} sx={{ mb: 3 }}>
//               <Chip label={`${state.recipeData.calories} kcal`} color="primary" />
//               <Chip label={`${state.recipeData.time} mins`} color="secondary" />
//               <Chip label={state.recipeData.region} variant="outlined" />
//             </Stack>
//           </Box>
//         </Card>
//       )}

//       {state.loading && (
//         <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
//           <CircularProgress />
//         </Box>
//       )}
      
//       {state.error && (
//         <Alert severity="error" sx={{ mb: 3 }}>
//           {state.error}
//         </Alert>
//       )}

//       {!state.loading && state.steps.length > 0 && (
//         <Card>
//           <Box sx={{ p: 3 }}>
//             <Typography variant="h5" gutterBottom>
//               Cooking Instructions
//             </Typography>
//             <List>
//               {state.steps.map((step, index) => (
//                 <React.Fragment key={index}>
//                   <ListItem>
//                     <ListItemText
//                       primary={`Step ${index + 1}`}
//                       secondary={step}
//                     />
//                   </ListItem>
//                   {index < state.steps.length - 1 && <Divider />}
//                 </React.Fragment>
//               ))}
//             </List>
//           </Box>
//         </Card>
//       )}
      
//       {!state.loading && state.steps.length === 0 && !state.error && (
//         <Alert severity="info" sx={{ mb: 3 }}>
//           No cooking instructions available for this recipe.
//         </Alert>
//       )}
//     </Box>
//   );
// };

// export default RecipeDetail;


import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { styled, alpha, useTheme } from '@mui/material/styles';
import {
  Box, Typography, Button, Card, CardMedia, Chip,
  List, ListItem, ListItemText, Divider, CircularProgress,
  Alert, Stack, Container, Grid, Paper, Avatar, useMediaQuery,
  Stepper, Step, StepLabel, StepContent, Rating, Tooltip
} from '@mui/material';
import {
  ArrowBack, LocalFireDepartment, AccessTime, Public, 
  FitnessCenter, Grain, Opacity, RestaurantMenu, 
  CheckCircle, Timer, LocalDining, Restaurant, 
  KeyboardArrowRight, MenuBook, Info
} from '@mui/icons-material';

// Enhanced styled components matching TodayMeals
const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
  height: 400,
  objectFit: 'cover',
  transition: 'transform 0.6s',
  '&:hover': {
    transform: 'scale(1.03)'
  }
}));

const StyledBadge = styled(Box)(({ theme }) => ({
  position: 'absolute',
  top: 20,
  right: 20,
  backgroundColor: theme.palette.success.main,
  color: theme.palette.common.white,
  padding: theme.spacing(1, 2),
  borderRadius: theme.spacing(2),
  fontWeight: 'bold',
  boxShadow: theme.shadows[3],
  zIndex: 2
}));

const NutrientCircle = styled(Box)(({ theme }) => ({
  position: 'relative',
  width: 80,
  height: 80,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto'
}));

const InfoChip = styled(Chip)(({ theme }) => ({
  borderRadius: 16,
  fontWeight: 600,
  boxShadow: theme.shadows[1],
  '& .MuiChip-icon': {
    marginLeft: theme.spacing(0.5)
  }
}));

const StyledStep = styled(Step)(({ theme }) => ({
  '& .MuiStepLabel-root': {
    padding: theme.spacing(1, 0)
  },
  '& .MuiStepContent-root': {
    borderLeft: `2px solid ${theme.palette.divider}`,
    marginLeft: theme.spacing(1.125),
    paddingLeft: theme.spacing(2.5)
  }
}));

const StyledStepLabel = styled(StepLabel)(({ theme }) => ({
  '& .MuiStepLabel-iconContainer': {
    paddingRight: theme.spacing(2)
  },
  '& .MuiStepIcon-root.Mui-active': {
    color: theme.palette.primary.main
  },
  '& .MuiStepIcon-root.Mui-completed': {
    color: theme.palette.success.main
  }
}));

const RecipeInfoCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2.5),
  borderRadius: theme.spacing(2),
  height: '100%',
  boxShadow: theme.shadows[1],
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: theme.shadows[6]
  }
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

const RecipeDetail = () => {
  const { recipeId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Enhanced state with additional details
  const [state, setState] = useState({
    loading: true,
    error: null,
    steps: [],
    activeStep: -1,
    recipeData: location.state?.mealData || null,
    ingredients: [],
    nutrition: {},
    difficulty: 'medium',
    servings: 4,
    totalTime: 0,
    prepTime: 0,
    cookTime: 0,
    rating: 4.5,
    reviews: 128
  });

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      try {
        setState(prev => ({ ...prev, loading: true, error: null }));
        
        // If recipeId is not in URL params, try to get it from the state
        const actualRecipeId = recipeId || state.recipeData?.recipeId;
        
        if (!actualRecipeId) {
          throw new Error('Recipe ID not found');
        }
        
        console.log('Fetching recipe details for:', actualRecipeId);
        
        // Fetch recipe instructions
        const instructionsResponse = await fetch(
          `/external-api/instructions/${actualRecipeId}`
        );
        
        if (!instructionsResponse.ok) {
          throw new Error(`Failed to fetch instructions: ${await instructionsResponse.text()}`);
        }
        
        const instructionsData = await instructionsResponse.json();
        
        // Mock fetch for ingredients and nutrition (in a real app, this would be a separate API call)
        const mockIngredients = [
          { name: 'Chicken breasts', amount: '2', unit: 'pieces' },
          { name: 'Olive oil', amount: '2', unit: 'tbsp' },
          { name: 'Garlic', amount: '3', unit: 'cloves' },
          { name: 'Fresh herbs', amount: '1/4', unit: 'cup' },
          { name: 'Lemon juice', amount: '2', unit: 'tbsp' },
          { name: 'Salt', amount: '1', unit: 'tsp' },
          { name: 'Black pepper', amount: '1/2', unit: 'tsp' },
        ];
        
        const mockNutrition = {
          Calories: state.recipeData?.calories || 450,
          'Protein (g)': 35,
          'Carbohydrate, by difference (g)': 22,
          'Total lipid (fat) (g)': 18,
          'Fiber (g)': 4.2,
          'Sugars (g)': 2.5,
          'Calcium (mg)': 120,
          'Iron (mg)': 2.8,
          'Sodium (mg)': 520,
          'Vitamin C (mg)': 15,
          'Vitamin A (IU)': 1200,
        };
        
        // Calculate cooking time components
        const prepTime = Math.floor((state.recipeData?.time || 30) * 0.3);
        const cookTime = (state.recipeData?.time || 30) - prepTime;
        
        setState(prev => ({
          ...prev,
          loading: false,
          steps: instructionsData.steps || [],
          ingredients: mockIngredients,
          nutrition: mockNutrition,
          totalTime: state.recipeData?.time || 30,
          prepTime,
          cookTime,
          servings: 4
        }));
      } catch (err) {
        console.error('Error fetching recipe details:', err);
        setState(prev => ({
          ...prev,
          loading: false,
          error: err.message
        }));
      }
    };

    fetchRecipeDetails();
  }, [recipeId, state.recipeData?.recipeId, state.recipeData?.time, state.recipeData?.calories]);

  const handleStepClick = (step) => {
    setState(prev => ({
      ...prev,
      activeStep: prev.activeStep === step ? -1 : step
    }));
  };

  // If no recipe data and not loading, show error
  if (!state.loading && !state.recipeData && !state.error) {
    return (
      <Box sx={{ p: 3 }}>
        <Button startIcon={<ArrowBack />} onClick={() => navigate('/today')} sx={{ mb: 3 }}>
          Back to Today's Meals
        </Button>
        <Alert severity="error">
          Recipe information not found. Please go back and try again.
        </Alert>
      </Box>
    );
  }

  if (state.loading) {
    return (
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '80vh' 
      }}>
        <CircularProgress size={60} thickness={4} color="primary" />
        <Typography variant="h6" color="text.secondary" sx={{ mt: 3 }}>
          Loading recipe details...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate('/today')}
              variant="outlined"
              sx={{ borderRadius: 8, mr: 2 }}
            >
              Back to Today's Meals
            </Button>
            <Typography variant="h4" fontWeight={600} color="primary.main">
              Recipe Details
            </Typography>
          </Box>

          {state.error && (
            <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
              {state.error}
            </Alert>
          )}

          {state.recipeData && (
            <Grid container spacing={4}>
              {/* Recipe main card */}
              <Grid item xs={12}>
                <Card sx={{ 
                  borderRadius: 3, 
                  overflow: 'hidden',
                  boxShadow: theme.shadows[4],
                  position: 'relative'
                }}>
                  <Box sx={{ position: 'relative' }}>
                    <StyledCardMedia
                      component="img"
                      image={state.recipeData.img}
                      alt={state.recipeData.name}
                    />
                    <StyledBadge>
                      {state.recipeData.calories} kcal
                    </StyledBadge>
                  </Box>
                  <Box sx={{ p: 3 }}>
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={8}>
                        <Box>
                          <Typography variant="h3" gutterBottom fontWeight={700}>
                            {state.recipeData.name}
                          </Typography>
                          
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                            <Rating value={state.rating} precision={0.5} readOnly />
                            <Typography variant="body2" color="text.secondary">
                              {state.rating}/5 ({state.reviews} reviews)
                            </Typography>
                          </Stack>
                          
                          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3 }}>
                            <InfoChip 
                              icon={<AccessTime />} 
                              label={`${state.totalTime} mins total`} 
                              color="secondary" 
                            />
                            <InfoChip 
                              icon={<Public />} 
                              label={state.recipeData.region} 
                              color="primary" 
                              variant="outlined" 
                            />
                            <InfoChip 
                              icon={<Restaurant />} 
                              label={`${state.difficulty} difficulty`} 
                              color="warning" 
                              variant="outlined" 
                            />
                            <InfoChip 
                              icon={<LocalDining />} 
                              label={`${state.servings} servings`} 
                              color="info" 
                              variant="outlined" 
                            />
                          </Stack>
                          
                          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                            A delicious {state.recipeData.region} recipe that combines fresh ingredients with aromatic spices 
                            to create a memorable dining experience. Perfect for {state.recipeData.mealType || 'any meal'} 
                            and ready in just {state.totalTime} minutes.
                          </Typography>
                        </Box>
                      </Grid>
                      
                      <Grid item xs={12} md={4}>
                        <Box sx={{ 
                          bgcolor: alpha(theme.palette.primary.main, 0.05), 
                          p: 2, 
                          borderRadius: 2,
                          border: `1px solid ${alpha(theme.palette.primary.main, 0.1)}`
                        }}>
                          <Typography variant="h6" gutterBottom fontWeight={600} color="primary">
                            Time Breakdown
                          </Typography>
                          
                          <Grid container spacing={2} sx={{ mb: 2 }}>
                            <Grid item xs={4}>
                              <Box sx={{ textAlign: 'center' }}>
                                <Timer sx={{ color: 'primary.main', mb: 1, fontSize: 28 }} />
                                <Typography variant="body2" color="text.secondary">
                                  Prep Time
                                </Typography>
                                <Typography variant="h6" fontWeight={600}>
                                  {state.prepTime} min
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={4}>
                              <Box sx={{ textAlign: 'center' }}>
                                <LocalFireDepartment sx={{ color: 'error.main', mb: 1, fontSize: 28 }} />
                                <Typography variant="body2" color="text.secondary">
                                  Cook Time
                                </Typography>
                                <Typography variant="h6" fontWeight={600}>
                                  {state.cookTime} min
                                </Typography>
                              </Box>
                            </Grid>
                            <Grid item xs={4}>
                              <Box sx={{ textAlign: 'center' }}>
                                <AccessTime sx={{ color: 'secondary.main', mb: 1, fontSize: 28 }} />
                                <Typography variant="body2" color="text.secondary">
                                  Total Time
                                </Typography>
                                <Typography variant="h6" fontWeight={600}>
                                  {state.totalTime} min
                                </Typography>
                              </Box>
                            </Grid>
                          </Grid>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Card>
              </Grid>
              
              {/* Nutritional info */}
              <Grid item xs={12}>
                <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
                  <Box sx={{ 
                    bgcolor: alpha(theme.palette.primary.main, 0.08), 
                    p: 2, 
                    borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`
                  }}>
                    <Typography variant="h5" fontWeight={600}>
                      <LocalFireDepartment sx={{ verticalAlign: 'middle', mr: 1 }} />
                      Nutritional Information
                    </Typography>
                  </Box>
                  <CardMedia>
                    <Box sx={{ p: 3 }}>
                      <Grid container spacing={3} justifyContent="center">
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={state.nutrition.Calories || 0}
                            color={theme.palette.error.main}
                            label="Calories"
                            max={800}
                            icon={<LocalFireDepartment color="error" />}
                          />
                        </Grid>
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={parseFloat(state.nutrition['Protein (g)'] || 0).toFixed(1)}
                            color={theme.palette.primary.main}
                            label="Protein"
                            max={50}
                            icon={<FitnessCenter color="primary" />}
                          />
                        </Grid>
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={parseFloat(state.nutrition['Carbohydrate, by difference (g)'] || 0).toFixed(1)}
                            color={theme.palette.warning.main}
                            label="Carbs"
                            max={100}
                            icon={<Grain color="warning" />}
                          />
                        </Grid>
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={parseFloat(state.nutrition['Total lipid (fat) (g)'] || 0).toFixed(1)}
                            color={theme.palette.info.main}
                            label="Fat"
                            max={30}
                            icon={<Opacity color="info" />}
                          />
                        </Grid>
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={parseFloat(state.nutrition['Fiber (g)'] || 0).toFixed(1)}
                            color={theme.palette.success.main}
                            label="Fiber"
                            max={15}
                            icon={<Restaurant color="success" />}
                          />
                        </Grid>
                        <Grid item xs={6} sm={3} md={2}>
                          <CircularProgressWithLabel
                            value={parseFloat(state.nutrition['Sodium (mg)'] || 0).toFixed(1)}
                            color={theme.palette.grey[700]}
                            label="Sodium"
                            max={1000}
                            icon={<Info />}
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </CardMedia>
                </Card>
              </Grid>
              
              {/* Ingredients and instructions */}
              <Grid item xs={12} md={4}>
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    <RecipeInfoCard>
                      <Typography variant="h5" gutterBottom fontWeight={600} color="primary.main">
                        <RestaurantMenu sx={{ verticalAlign: 'middle', mr: 1 }} />
                        Ingredients
                      </Typography>
                      <Divider sx={{ mb: 2 }} />
                      <List sx={{ p: 0 }}>
                        {state.ingredients.map((ingredient, index) => (
                          <ListItem 
                            key={index} 
                            sx={{ 
                              py: 1, 
                              px: 0,
                              borderBottom: index < state.ingredients.length - 1 ? 
                                `1px solid ${alpha(theme.palette.divider, 0.1)}` : 'none'
                            }}
                          >
                            <Box sx={{ 
                              display: 'flex', 
                              alignItems: 'center',
                              '&:hover': { 
                                transform: 'translateX(5px)',
                                transition: 'transform 0.3s ease'
                              }
                            }}>
                              <Avatar 
                                sx={{ 
                                  width: 32, 
                                  height: 32, 
                                  mr: 2,
                                  bgcolor: 'primary.light',
                                  color: 'primary.contrastText'
                                }}
                              >
                                {index + 1}
                              </Avatar>
                              <ListItemText
                                primary={ingredient.name}
                                secondary={`${ingredient.amount} ${ingredient.unit}`}
                                primaryTypographyProps={{ fontWeight: 500 }}
                              />
                            </Box>
                          </ListItem>
                        ))}
                      </List>
                      <Box sx={{ mt: 3, p: 2, bgcolor: alpha(theme.palette.warning.main, 0.08), borderRadius: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          <InfoChip icon={<LocalDining />} label={`${state.servings} servings`} size="small" sx={{ mb: 1 }} />
                          <br />
                          All ingredients are calculated for {state.servings} servings. Adjust quantities accordingly if preparing for more or fewer people.
                        </Typography>
                      </Box>
                    </RecipeInfoCard>
                  </motion.div>
                </AnimatePresence>
              </Grid>
              
              <Grid item xs={12} md={8}>
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <RecipeInfoCard>
                      <Typography variant="h5" gutterBottom fontWeight={600} color="primary.main">
                        <MenuBook sx={{ verticalAlign: 'middle', mr: 1 }} />
                        Cooking Instructions
                      </Typography>
                      <Divider sx={{ mb: 3 }} />
                      
                      {state.steps.length > 0 ? (
                        <Stepper nonLinear activeStep={state.activeStep} orientation="vertical">
                          {state.steps.map((step, index) => (
                            <StyledStep key={index} completed={state.activeStep > index}>
                              <StyledStepLabel 
                                optional={
                                  <Typography variant="caption" color="text.secondary">
                                    Step {index + 1}
                                  </Typography>
                                }
                                onClick={() => handleStepClick(index)}
                                sx={{ cursor: 'pointer' }}
                              >
                                <Typography variant="body1" fontWeight={500}>
                                  {step.substring(0, 60)}
                                  {step.length > 60 && '...'}
                                </Typography>
                              </StyledStepLabel>
                              <StepContent>
                                <Box sx={{ mb: 2 }}>
                                  <Typography variant="body1" color="text.secondary">
                                    {step}
                                  </Typography>
                                </Box>
                                <Box sx={{ mb: 2, display: 'flex', justifyContent: 'flex-end' }}>
                                  <Button
                                    size="small"
                                    onClick={() => handleStepClick(-1)}
                                    sx={{ mr: 1 }}
                                  >
                                    Close
                                  </Button>
                                  {index < state.steps.length - 1 && (
                                    <Button
                                      variant="contained"
                                      size="small"
                                      onClick={() => handleStepClick(index + 1)}
                                      endIcon={<KeyboardArrowRight />}
                                    >
                                      Next Step
                                    </Button>
                                  )}
                                </Box>
                              </StepContent>
                            </StyledStep>
                          ))}
                        </Stepper>
                      ) : (
                        <Alert severity="info" sx={{ mb: 3 }}>
                          No cooking instructions available for this recipe.
                        </Alert>
                      )}
                      
                      {state.steps.length > 0 && state.activeStep === -1 && (
                        <Box sx={{ mt: 3, p: 2, bgcolor: alpha(theme.palette.primary.main, 0.08), borderRadius: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            <InfoChip icon={<Info />} label="Tip" size="small" sx={{ mb: 1 }} color="primary" />
                            <br />
                            Click on each step to see detailed instructions. Follow the steps in order for best results.
                          </Typography>
                        </Box>
                      )}
                    </RecipeInfoCard>
                  </motion.div>
                </AnimatePresence>
              </Grid>
              
              {/* Tips and additional information */}
              <Grid item xs={12}>
                <AnimatePresence>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                  >
                    <RecipeInfoCard>
                      <Typography variant="h5" gutterBottom fontWeight={600} color="primary.main">
                        <Info sx={{ verticalAlign: 'middle', mr: 1 }} />
                        Tips & Additional Information
                      </Typography>
                      <Divider sx={{ mb: 3 }} />
                      
                      <Grid container spacing={3}>
                        <Grid item xs={12} md={6}>
                          <Box>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                              Recipe Tips
                            </Typography>
                            <List>
                              <ListItem>
                                <ListItemText 
                                  primary="Preparation" 
                                  secondary="Prepare all ingredients before starting to cook for a smoother experience."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                              <ListItem>
                                <ListItemText 
                                  primary="Storage" 
                                  secondary="Store leftovers in an airtight container in the refrigerator for up to 3 days."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                              <ListItem>
                                <ListItemText 
                                  primary="Substitutions" 
                                  secondary="Feel free to substitute ingredients based on dietary preferences or availability."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                            </List>
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Box>
                            <Typography variant="h6" gutterBottom fontWeight={600}>
                              Health Benefits
                            </Typography>
                            <List>
                              <ListItem>
                                <ListItemText 
                                  primary="Protein-Rich" 
                                  secondary="High in protein to support muscle growth and repair."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                              <ListItem>
                                <ListItemText 
                                  primary="Balanced Nutrients" 
                                  secondary="Contains a good balance of carbohydrates, proteins, and fats."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                              <ListItem>
                                <ListItemText 
                                  primary="Rich in Vitamins" 
                                  secondary="Contains essential vitamins and minerals to support overall health."
                                  primaryTypographyProps={{ fontWeight: 600 }}
                                />
                              </ListItem>
                            </List>
                          </Box>
                        </Grid>
                      </Grid>
                    </RecipeInfoCard>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        variant="contained"
                        size="large"
                        onClick={() => navigate('/today')}
                        startIcon={<ArrowBack />}
                        sx={{ 
                          borderRadius: 8, 
                          px: 4, 
                          py: 1.5,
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
                        Back to Today's Meals
                      </Button>
                    </Box>
                  </motion.div>
                </AnimatePresence>
              </Grid>
            </Grid>
          )}
        </motion.div>
      </Container>
    </Box>
  );
};

export default RecipeDetail;