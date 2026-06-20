// import React, { useState } from 'react';
// import {
//   Today,          // For Meal Plan
//   MenuBook,       // For Recipes
//   ShoppingCart,   // For Grocery List
//   Settings,       // For Settings
//   Person          // For Profile
// } from '@mui/icons-material';
// import { Link } from 'react-router-dom';
// import {
//   ListItemButton,
//   ListItemIcon
// } from '@mui/material';
// import {
//   Box,
//   Grid,
//   Card,
//   CardContent,
//   Typography,
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   AppBar,
//   Toolbar,
//   List,
//   ListItem,
//   ListItemText,
//   IconButton,
//   Avatar,
//   Chip,
//   CardMedia
// } from '@mui/material';
// import {
//   Menu,
//   Logout,
//   RestaurantMenu,
//   FavoriteBorder,
//   AccessTime,
//   Close
// } from '@mui/icons-material';
// import { createTheme, ThemeProvider } from '@mui/material/styles';

// // Updated Color palette with terracotta
// const theme = createTheme({
//   palette: {
//     primary: { main: '#151515' },    // Deep lavender
//     secondary: { main: '#a63d40' },  // Warm terracotta
//     accent: '#151515',               // Light blue
//     background: '#4a4e69',           // Off-white
//     text: {
//       primary: '#697565',            // Dark gray
//       secondary: '#5e548e'           // Matching primary
//     }
//   },
//   typography: {
//     fontFamily: "'Inter', sans-serif",
//     h4: { fontWeight: 700 },
//     h6: { fontWeight: 600 },
//     body2: { color: '#6c757d' }
//   },
//   components: {
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: 12,
//           transition: 'transform 0.3s ease, box-shadow 0.3s ease',
//           '&:hover': {
//             transform: 'translateY(-4px)',
//             boxShadow: '0 6px 16px rgba(0, 0, 0, 0.1)'
//           }
//         }
//       }
//     },
//     MuiButton: {
//       styleOverrides: {
//         root: {
//           borderRadius: 8,
//           fontWeight: 500,
//           textTransform: 'none',
//           '&.MuiButton-containedSecondary': {
//             '&:hover': {
//               backgroundColor: '#b3593c'
//             }
//           }
//         }
//       }
//     }
//   }
// });

// const MealPlanner = () => {
//   const [openDialog, setOpenDialog] = useState(false);
//   const [selectedMeal, setSelectedMeal] = useState(null);

//   const meals = [
//     {
//       day: "Monday",
//       breakfast: { name: "Pancakes", calories: 350, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Dal & Roti", calories: 500, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Grilled Veggies", calories: 400, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Tuesday",
//       breakfast: { name: "Paratha", calories: 450, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Thali", calories: 600, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Grilled Chicken", calories: 550, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Wednesday",
//       breakfast: { name: "Oatmeal", calories: 300, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Pasta", calories: 450, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Salad", calories: 350, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Thursday",
//       breakfast: { name: "Smoothie", calories: 250, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Sandwich", calories: 400, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Stir Fry", calories: 500, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Friday",
//       breakfast: { name: "Toast", calories: 200, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Burger", calories: 600, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Pizza", calories: 700, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Saturday",
//       breakfast: { name: "Waffles", calories: 400, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Sushi", calories: 500, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Steak", calories: 800, img: "https://via.placeholder.com/100" },
//     },
//     {
//       day: "Sunday",
//       breakfast: { name: "Bagel", calories: 300, img: "https://via.placeholder.com/100" },
//       lunch: { name: "Curry", calories: 550, img: "https://via.placeholder.com/100" },
//       dinner: { name: "Soup", calories: 350, img: "https://via.placeholder.com/100" },
//     },
//   ];

//   return (
//     <ThemeProvider theme={theme}>
//       <Box sx={{
//         display: 'flex',
//         minHeight: '100vh',
//         bgcolor: 'background.default'
//       }}>
//         {/* Sidebar */}
//         <Box sx={{
//           width: { xs: '100%', md: '200px' }, // Fixed width for sidebar
//           height: '100vh',
//           p: 3,
//           bgcolor: 'primary.main',
//           position: 'fixed', // Fixed positioning
//           left: 0,
//           top: 0,
//           overflowY: 'auto', // Enable scrolling
//           zIndex: 1000, // Ensure sidebar is above other content
//           '&::-webkit-scrollbar': {
//             width: '6px',
//           },
//           '&::-webkit-scrollbar-thumb': {
//             backgroundColor: 'secondary.main',
//             borderRadius: '3px',
//           },
//           '&:before': {
//             content: '""',
//             position: 'absolute',
//             top: 0,
//             left: 0,
//             width: '4px',
//             height: '100%',
//             bgcolor: 'secondary.main',
//             zIndex: 1
//           }
//         }}>
//           {/* Sidebar content */}
//           <Box sx={{
//             display: 'flex',
//             flexDirection: 'column',
//             height: 'calc(100vh - 48px)', // Account for padding
//             overflowY: 'auto',
//           }}>
//             {/* Logo Section */}
//             <Box sx={{
//               display: 'flex',
//               alignItems: 'center',
//               mb: 4,
//               position: 'relative',
//               transition: 'left 0.3s ease',
//             }}>
//               <RestaurantMenu sx={{
//                 fontSize: 40,
//                 color: 'secondary.main',
//                 mr: 2,
//               }} />
//               <Typography variant="h6" sx={{
//                 color: 'white',
//                 fontWeight: 700,
//                 display: { xs: 'none', md: 'block' } // Hide text on mobile
//               }}>
//                 NutriPlan
//               </Typography>
//             </Box>

//             {/* Navigation Menu */}
//             <List sx={{ flexGrow: 1 }}>
//               {[
//                 { text: 'Meal Plan', icon: <Today />, path: '/' },
//                 { text: 'Recipes', icon: <MenuBook />, path: '/Today' },
//                 { text: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
//                 { text: 'Settings', icon: <Settings />, path: '/settings' }
//               ].map((item) => (
//                 <ListItem
//                   key={item.text}
//                   disablePadding
//                   sx={{
//                     mb: 1,
//                     '&:hover:before': {
//                       width: '100%',
//                       backgroundColor: 'rgba(255,255,255,0.1)'
//                     }
//                   }}
//                 >
//                   <ListItemButton
//                     component={Link}
//                     to="/Today"
//                     sx={{
//                       py: 1.5,
//                       px: 2,
//                       borderRadius: 2,
//                       transition: 'all 0.3s ease',
//                     }}
//                   >
//                     <ListItemIcon sx={{
//                       minWidth: '40px',
//                       color: 'rgba(255,255,255,0.7)',
//                     }}>
//                       {item.icon}
//                     </ListItemIcon>
//                     <ListItemText
//                       primary={item.text}
//                       primaryTypographyProps={{
//                         sx: {
//                           color: 'white',
//                           fontWeight: 500,
//                           display: { xs: 'none', md: 'block' } // Hide text on mobile
//                         }
//                       }}
//                     />
//                   </ListItemButton>
//                 </ListItem>
//               ))}
//             </List>

//             {/* Profile Section */}
//             <Box sx={{
//               pt: 2,
//               borderTop: '1px solid rgba(255,255,255,0.1)',
//               mt: 'auto' // Push to bottom
//             }}>
//               <Box sx={{
//                 display: 'flex',
//                 alignItems: 'center',
//                 p: 2,
//                 borderRadius: 2,
//               }}>
//                 <Avatar sx={{
//                   bgcolor: 'secondary.main',
//                   width: 40,
//                   height: 40,
//                   mr: 2,
//                 }}>
//                   <Person />
//                 </Avatar>
//                 <Box sx={{ display: { xs: 'none', md: 'block' } }}>
//                   <Typography variant="body2" sx={{ color: 'white', fontWeight: 500 }}>
//                     John Doe
//                   </Typography>
//                   <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
//                     Premium Member
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           </Box>
//         </Box>

//         {/* Main Content */}
//         <Box sx={{
//           flexGrow: 1,
//           p: 3,
//           marginLeft: { xs: 0, md: '280px' }, // Add margin to prevent overlap
//           width: { xs: '100%', md: 'calc(100% - 280px)' }, // Adjust width
//           overflowY: 'auto', // Enable scrolling for main content
//           height: '100vh', // Full height
//         }}>
//           {/* Header */}
//           <AppBar
//             position="static"
//             color="transparent"
//             elevation={0}
//             sx={{
//               bgcolor: 'white',
//               borderRadius: 3,
//               boxShadow: '0 2px 12px rgba(0,0,0,0.04)',
//               mb: 3
//             }}
//           >
//             <Toolbar>
//               <IconButton sx={{ display: { md: 'none' }, color: 'text.primary' }}>
//                 <Menu />
//               </IconButton>
//               <Typography variant="h6" sx={{
//                 flexGrow: 1,
//                 fontWeight: 600,
//                 color: 'primary.main'
//               }}>
//                 Weekly Meal Plan
//               </Typography>
//               <Button
//                 startIcon={<Logout />}
//                 sx={{
//                   color: 'text.secondary',
//                   '&:hover': { color: 'secondary.main' }
//                 }}
//               >
//                 Sign Out
//               </Button>
//             </Toolbar>
//           </AppBar>

//           {/* Meal Grid */}
//           <Grid container spacing={3}>
//             {meals.map((day) => (
//               <Grid item xs={12} key={day.day}>
//                 <Card sx={{ bgcolor: 'white' }}>
//                   <CardContent>
//                     <Box sx={{
//                       display: 'flex',
//                       alignItems: 'center',
//                       mb: 3,
//                       p: 2,
//                       bgcolor: ' rgba(241, 157, 12, 0.51)',
//                       borderRadius: 3
//                     }}>
//                       <Typography variant="h6" sx={{
//                         fontWeight: 600,
//                         color: 'primary.main'
//                       }}>
//                         {day.day}
//                       </Typography>
//                     </Box>

//                     <Grid container spacing={2}>
//                       {['breakfast', 'lunch', 'dinner'].map((mealType) => (
//                         <Grid item xs={12} md={4} key={mealType}>
//                           <Card>
//                             <CardMedia
//                               component="img"
//                               height="140"
//                               image={day[mealType].img}
//                               alt={day[mealType].name}
//                               sx={{ borderBottom: '3px solid', borderColor: 'secondary.main' }}
//                             />
//                             <CardContent>
//                               <Chip
//                                 label={mealType}
//                                 size="small"
//                                 sx={{
//                                   bgcolor: 'accent',
//                                   color: 'white',
//                                   mb: 2,
//                                   fontWeight: 500
//                                 }}
//                               />
//                               <Typography variant="h6" sx={{
//                                 mb: 1,
//                                 color: 'text.primary',
//                                 fontWeight: 700,
//                                 textShadow: '0 2px 4px rgba(56, 44, 42, 0.15)',
//                                 letterSpacing: '0.3px',
//                                 position: 'relative',
//                                 '&:after': {
//                                   content: '""',
//                                   position: 'absolute',
//                                   bottom: -4,
//                                   left: 0,
//                                   width: '40%',
//                                   height: '2px',
//                                   bgcolor: 'secondary.main',
//                                   borderRadius: 2
//                                 }
//                               }}>
//                                 {day[mealType].name}
//                               </Typography>
//                               <Box sx={{
//                                 display: 'flex',
//                                 alignItems: 'center',
//                                 gap: 1.5,
//                                 color: 'text.secondary',
//                                 mb: 2
//                               }}>
//                                 <AccessTime fontSize="small" />
//                                 <Typography variant="body2">25 min</Typography>
//                                 <FavoriteBorder fontSize="small" />
//                                 <Typography variant="body2">
//                                   {day[mealType].calories} kcal
//                                 </Typography>
//                               </Box>
//                               <Button
//                                 fullWidth
//                                 variant="contained"
//                                 sx={{
//                                   bgcolor: 'secondary.main',
//                                   color: 'white',
//                                   '&:hover': { bgcolor: '#b3593c' }
//                                 }}
//                                 onClick={() => setOpenDialog(true)}
//                               >
//                                 Customize Meal
//                               </Button>
//                             </CardContent>
//                           </Card>
//                         </Grid>
//                       ))}
//                     </Grid>
//                   </CardContent>
//                 </Card>
//               </Grid>
//             ))}
//           </Grid>

//           {/* Meal Dialog */}
//           <Dialog
//             open={openDialog}
//             onClose={() => setOpenDialog(false)}
//             fullWidth
//             maxWidth="md"
//             PaperProps={{
//               sx: {
//                 borderRadius: 3,
//                 overflow: 'hidden',
//                 background: '#ffffff',
//                 boxShadow: '0 12px 32px rgba(0,0,0,0.15)'
//               }
//             }}
//           >
//             <DialogTitle sx={{
//               bgcolor: 'primary.main',
//               color: 'white',
//               py: 2,
//               position: 'relative',
//               '&::after': {
//                 content: '""',
//                 position: 'absolute',
//                 bottom: 0,
//                 left: 0,
//                 right: 0,
//                 height: '4px',
//                 background: `linear-gradient(90deg, ${theme.palette.secondary.main} 0%, ${theme.palette.primary.main} 100%)`
//               }
//             }}>
//               <Box display="flex" alignItems="center">
//                 <RestaurantMenu sx={{
//                   mr: 2,
//                   fontSize: 32,
//                   color: 'secondary.main'
//                 }} />
//                 <Box>
//                   <Typography variant="h5" sx={{ fontWeight: 700 }}>
//                     Meal Alternatives
//                   </Typography>
//                   <Typography variant="body2" sx={{ opacity: 0.9 }}>
//                     Suggested replacements for your current selection
//                   </Typography>
//                 </Box>
//               </Box>
//               <IconButton
//                 onClick={() => setOpenDialog(false)}
//                 sx={{
//                   position: 'absolute',
//                   right: 16,
//                   top: 16,
//                   color: 'white',
//                   bgcolor: 'rgba(0,0,0,0.1)',
//                   '&:hover': {
//                     bgcolor: 'rgba(0,0,0,0.2)'
//                   }
//                 }}
//               >
//                 <Close />
//               </IconButton>
//             </DialogTitle>

//             <DialogContent dividers sx={{
//               p: 3,
//               bgcolor: '#f8f9fa',
//               '& .MuiDialogContent-dividers': {
//                 borderColor: 'divider'
//               }
//             }}>
//               <Grid container spacing={3}>
//                 {[1, 2, 3].map((item) => (
//                   <Grid item xs={12} sm={6} key={item}>
//                     <Card sx={{
//                       position: 'relative',
//                       overflow: 'visible',
//                       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//                       '&:hover': {
//                         transform: 'translateY(-4px)',
//                         boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
//                       }
//                     }}>
//                       {/* Premium Badge */}
//                       <Chip
//                         label="Chef's Pick"
//                         size="small"
//                         sx={{
//                           position: 'absolute',
//                           top: -10,
//                           right: -10,
//                           zIndex: 1,
//                           bgcolor: 'secondary.main',
//                           color: 'white',
//                           fontWeight: 600,
//                           boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
//                         }}
//                       />

//                       <CardMedia
//                         component="img"
//                         height="160"
//                         image={`https://source.unsplash.com/random/600x400?meal-${item}`}
//                         alt="Meal option"
//                         sx={{
//                           objectFit: 'cover',
//                           borderBottom: '3px solid',
//                           borderColor: 'secondary.main'
//                         }}
//                       />

//                       <CardContent sx={{ bgcolor: 'white' }}>
//                         <Typography variant="h6" sx={{
//                           fontWeight: 600,
//                           mb: 1,
//                           display: 'flex',
//                           alignItems: 'center',
//                           gap: 1
//                         }}>
//                           <Box component="span" sx={{
//                             width: 8,
//                             height: 8,
//                             bgcolor: 'secondary.main',
//                             borderRadius: '50%'
//                           }} />
//                           Gourmet Bowl #{item}
//                         </Typography>

//                         <Box sx={{
//                           display: 'flex',
//                           gap: 1.5,
//                           mb: 2,
//                           flexWrap: 'wrap'
//                         }}>
//                           <Chip
//                             label="High Protein"
//                             size="small"
//                             sx={{
//                               bgcolor: 'rgba(204,107,73,0.1)',
//                               color: 'secondary.main',
//                               fontWeight: 500
//                             }}
//                           />
//                           <Chip
//                             label="Low Carb"
//                             size="small"
//                             sx={{
//                               bgcolor: 'rgba(94,84,142,0.1)',
//                               color: 'primary.main',
//                               fontWeight: 500
//                             }}
//                           />
//                         </Box>

//                         <Grid container spacing={1} sx={{ mb: 2 }}>
//                           <Grid item xs={4}>
//                             <Box sx={{ textAlign: 'center' }}>
//                               <Typography variant="overline" sx={{
//                                 display: 'block',
//                                 color: 'text.secondary'
//                               }}>
//                                 Calories
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                                 450
//                               </Typography>
//                             </Box>
//                           </Grid>
//                           <Grid item xs={4}>
//                             <Box sx={{ textAlign: 'center' }}>
//                               <Typography variant="overline" sx={{
//                                 display: 'block',
//                                 color: 'text.secondary'
//                               }}>
//                                 Protein
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                                 32g
//                               </Typography>
//                             </Box>
//                           </Grid>
//                           <Grid item xs={4}>
//                             <Box sx={{ textAlign: 'center' }}>
//                               <Typography variant="overline" sx={{
//                                 display: 'block',
//                                 color: 'text.secondary'
//                               }}>
//                                 Time
//                               </Typography>
//                               <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                                 25m
//                               </Typography>
//                             </Box>
//                           </Grid>
//                         </Grid>

//                         <Button
//                           fullWidth
//                           variant="contained"
//                           sx={{
//                             bgcolor: 'primary.main',
//                             color: 'white',
//                             fontWeight: 600,
//                             py: 1.5,
//                             '&:hover': {
//                               bgcolor: 'primary.dark',
//                               boxShadow: '0 4px 12px rgba(94,84,142,0.3)'
//                             }
//                           }}
//                         >
//                           Select Option
//                           <Box component="span" sx={{
//                             ml: 1.5,
//                             bgcolor: 'rgba(255,255,255,0.2)',
//                             px: 1.5,
//                             borderRadius: 1,
//                             fontSize: '0.8em'
//                           }}>
//                             + 150 kcal
//                           </Box>
//                         </Button>
//                       </CardContent>
//                     </Card>
//                   </Grid>
//                 ))}
//               </Grid>
//             </DialogContent>
//           </Dialog>
//         </Box>
//       </Box>
//     </ThemeProvider>
//   );
// };

// export default MealPlanner;


// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { motion } from 'framer-motion';
// import {
//   Today, MenuBook, ShoppingCart, Settings, Person,
//   Logout, RestaurantMenu, Favorite, AccessTime,
//   Close, Menu, ExpandMore
// } from '@mui/icons-material';
// import {
//   Box, Grid, Card, CardContent, Typography, Button,
//   Dialog, DialogTitle, DialogContent, AppBar, Toolbar,
//   List, ListItem, ListItemText, IconButton, Avatar,
//   Chip, CardMedia, Divider, Collapse
// } from '@mui/material';
// import { createTheme, ThemeProvider, styled } from '@mui/material/styles';

// const theme = createTheme({
//   palette: {
//     primary: { main: '#2D3748' },
//     secondary: { main: '#E53E3E' },
//     background: { default: '#F7FAFC' },
//     text: { primary: '#2D3748', secondary: '#718096' }
//   },
//   typography: {
//     fontFamily: "'Inter', sans-serif",
//     h4: { fontWeight: 700 },
//     h6: { fontWeight: 600 },
//     body2: { color: '#718096' }
//   },
//   components: {
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: '12px',
//           boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//           transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//           '&:hover': {
//             transform: 'translateY(-2px)',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
//           }
//         }
//       }
//     }
//   }
// });





// import React, { useState, useEffect, useCallback } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import {
//   Today, MenuBook, ShoppingCart, Settings, Person,
//   Logout, RestaurantMenu, FavoriteBorder, AccessTime,
//   Close, Menu, ErrorOutline
// } from '@mui/icons-material';
// import {
//   ListItemButton, ListItemIcon, Box, Grid, Card, CardContent,
//   Typography, Button, Dialog, DialogTitle, DialogContent,
//   AppBar, Toolbar, List, ListItem, ListItemText, IconButton,
//   Avatar, Chip, CardMedia, CircularProgress, Alert, Snackbar
// } from '@mui/material';
// import { createTheme, ThemeProvider, styled } from '@mui/material/styles';
// import { format } from 'date-fns';
// import { motion } from 'framer-motion';

// const theme = createTheme({
//   palette: {
//     primary: { main: '#2D3748' },
//     secondary: { main: '#E53E3E' },
//     success: { main: '#38A169' },
//     error: { main: '#E53E3E' },
//     background: { default: '#F7FAFC' }
//   },
//   typography: {
//     fontFamily: "'Inter', sans-serif",
//     h4: { fontWeight: 700 },
//     h6: { fontWeight: 600 }
//   },
//   components: {
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: '12px',
//           boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
//           transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//           '&:hover': {
//             transform: 'translateY(-2px)',
//             boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
//           }
//         }
//       }
//     }
//   }
// });

// const StyledTooltip = styled('div')(({ theme }) => ({
//   position: 'absolute',
//   top: '-10px',
//   right: '-10px',
//   backgroundColor: theme.palette.secondary.main,
//   color: 'white',
//   padding: '4px 8px',
//   borderRadius: '4px',
//   fontSize: '0.75rem',
//   fontWeight: 600,
//   zIndex: 1
// }));

// const MealPlanner = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const [state, setState] = useState({
//     meals: [],
//     dialogOpen: false,
//     selectedMeal: null,
//     loading: true,
//     error: null,
//     snackbar: { open: false, message: '', severity: 'info' }
//   });

//   const fetchMealPlan = useCallback(async () => {
//     try {
//       setState(prev => ({ ...prev, loading: true, error: null }));

//       // Fetch user preferences
//       const prefsResponse = await fetch('/api/preferences', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!prefsResponse.ok) throw new Error('Failed to load preferences');
//       const preferences = await prefsResponse.json();

//       // Fetch recipes
//       const recipesResponse = await fetch(
//         'https://cosylab.iiitd.edu.in/recipe-search/recipe?pageSize=1000',
//         { headers: { 'x-api-key': 'cosylab' } }
//       );

//       if (!recipesResponse.ok) throw new Error('Failed to load recipes');
//       const { payload: { data: recipes } } = await recipesResponse.json();

//       // Generate meal plan
//       const filteredRecipes = filterRecipes(preferences, recipes);
//       if (filteredRecipes.length < 3) {
//         throw new Error('Not enough recipes match your preferences');
//       }

//       const generatedMeals = generateWeeklyPlan(filteredRecipes);
//       setState(prev => ({
//         ...prev,
//         meals: generatedMeals,
//         loading: false
//       }));
//     } catch (error) {
//       setState(prev => ({
//         ...prev,
//         loading: false,
//         error: error.message,
//         snackbar: { open: true, message: error.message, severity: 'error' }
//       }));
//     }
//   }, []);


// // MealPlanner.js
// useEffect(() => {
//   if (!user) {
//     navigate('/login');
//     return;
//   }

//   if (!user?.preferencesCompleted) {
//     navigate('/user-preferences'); // Redirect to preferences if not completed
//     return;
//   }

//   fetchMealPlan();
// }, [user, fetchMealPlan, navigate]);


//   const filterRecipes = (preferences, recipes) => {
//     return recipes.filter(recipe => {
//       const dietMatch = preferences.diet === 'Anything' || 
//         recipe[preferences.diet.toLowerCase()] === '1.0';
//       const restrictionMatch = preferences.restrictions.every(
//         r => !recipe[r.toLowerCase()]
//       );
//       return dietMatch && restrictionMatch;
//     });
//   };

//   const generateWeeklyPlan = (recipes) => {
//     const days = [...Array(7)].map((_, i) => 
//       format(new Date().setDate(new Date().getDate() + i), 'EEEE')
//     );

//     return days.map(day => ({
//       day,
//       breakfast: selectRandomRecipe(recipes),
//       lunch: selectRandomRecipe(recipes),
//       dinner: selectRandomRecipe(recipes)
//     }));
//   };

//   const selectRandomRecipe = (recipes) => {
//     const randomIndex = Math.floor(Math.random() * recipes.length);
//     const recipe = recipes[randomIndex];
//     return {
//       id: recipe.Recipe_id,
//       name: recipe.Recipe_title,
//       calories: recipe['Energy (kcal)'],
//       protein: recipe['Protein (g)'],
//       carbs: recipe['Carbohydrate, by difference (g)'],
//       time: recipe.total_time,
//       image: recipe.img_url || 'https://via.placeholder.com/300'
//     };
//   };

//   const handleMealSwap = async (selectedMeal, newMeal) => {
//     try {
//       // API call to save meal swap
//       await fetch('/api/meal-plan', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify({
//           originalMeal: selectedMeal,
//           newMeal
//         })
//       });

//       setState(prev => ({
//         ...prev,
//         meals: prev.meals.map(day => ({
//           ...day,
//           ...(day[selectedMeal.mealType]?.id === selectedMeal.id && {
//             [selectedMeal.mealType]: newMeal
//           })
//         })),
//         dialogOpen: false,
//         snackbar: { open: true, message: 'Meal updated successfully!', severity: 'success' }
//       }));
//     } catch (error) {
//       setState(prev => ({
//         ...prev,
//         snackbar: { open: true, message: 'Failed to update meal', severity: 'error' }
//       }));
//     }
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   const handleSnackbarClose = () => {
//     setState(prev => ({ ...prev, snackbar: { ...prev.snackbar, open: false } }));
//   };

//   if (state.loading) {
//     return (
//       <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
//         <CircularProgress size={60} thickness={4} />
//       </Box>
//     );
//   }

//   if (state.error) {
//     return (
//       <Box sx={{ textAlign: 'center', p: 4 }}>
//         <ErrorOutline sx={{ fontSize: 60, color: 'error.main', mb: 2 }} />
//         <Typography variant="h5" gutterBottom>
//           Unable to load meal plan
//         </Typography>
//         <Typography sx={{ mb: 2 }}>{state.error}</Typography>
//         <Button
//           variant="contained"
//           color="primary"
//           onClick={fetchMealPlan}
//         >
//           Retry
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <ThemeProvider theme={theme}>
//       <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>

//         {/* Navigation Sidebar */}
//         <NavigationSidebar user={user} />

//         {/* Main Content */}
//         <MainContentArea>
//           <AppBar position="static" color="transparent" elevation={0}>
//             <Toolbar>
//               <Typography variant="h6" sx={{ flexGrow: 1 }}>
//                 Weekly Meal Plan - {format(new Date(), 'MMMM yyyy')}
//               </Typography>
//               <Button
//                 startIcon={<Logout />}
//                 onClick={handleLogout}
//                 color="inherit"
//               >
//                 Sign Out
//               </Button>
//             </Toolbar>
//           </AppBar>

//           <Grid container spacing={3} sx={{ p: 3 }}>
//             {state.meals.map((day) => (
//               <Grid item xs={12} key={day.day}>
//                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
//                   <DayCard
//                     day={day}
//                     onMealSelect={(mealType) => setState(prev => ({
//                       ...prev,
//                       dialogOpen: true,
//                       selectedMeal: { ...day[mealType], mealType }
//                     }))}
//                   />
//                 </motion.div>
//               </Grid>
//             ))}
//           </Grid>
//         </MainContentArea>

//         {/* Meal Customization Dialog */}
//         <MealDialog
//           open={state.dialogOpen}
//           onClose={() => setState(prev => ({ ...prev, dialogOpen: false }))}
//           selectedMeal={state.selectedMeal}
//           onMealSwap={handleMealSwap}
//         />

//         <Snackbar
//           open={state.snackbar.open}
//           autoHideDuration={6000}
//           onClose={handleSnackbarClose}
//         >
//           <Alert
//             severity={state.snackbar.severity}
//             sx={{ width: '100%' }}
//           >
//             {state.snackbar.message}
//           </Alert>
//         </Snackbar>
//       </Box>
//     </ThemeProvider>
//   );
// };

// // Sub-components for better maintainability
// const NavigationSidebar = ({ user }) => (
//   <Box sx={{
//     width: 280,
//     flexShrink: 0,
//     bgcolor: 'primary.main',
//     color: 'white',
//     height: '100vh',
//     overflowY: 'auto',
//     display: { xs: 'none', md: 'block' }
//   }}>
//     <List>
//       {[
//         { text: 'Meal Plan', icon: <Today />, path: '/' },
//         { text: 'Recipes', icon: <MenuBook />, path: '/recipes' },
//         { text: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
//         { text: 'Profile', icon: <Person />, path: '/profile' }
//       ].map((item) => (
//         <ListItem key={item.text} disablePadding>
//           <ListItemButton component={Link} to={item.path}>
//             <ListItemIcon sx={{ color: 'inherit' }}>{item.icon}</ListItemIcon>
//             <ListItemText primary={item.text} />
//           </ListItemButton>
//         </ListItem>
//       ))}
//     </List>
//   </Box>
// );

// const DayCard = ({ day, onMealSelect }) => (
//   <Card>
//     <CardContent>
//       <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
//         {day.day}
//       </Typography>
//       <Grid container spacing={2}>
//         {['breakfast', 'lunch', 'dinner'].map((mealType) => (
//           <Grid item xs={12} md={4} key={mealType}>
//             <motion.div whileHover={{ scale: 1.02 }}>
//               <Card>
//                 <CardMedia
//                   component="img"
//                   height="160"
//                   image={day[mealType].image}
//                   alt={day[mealType].name}
//                   sx={{ bgcolor: 'grey.100' }}
//                 />
//                 <CardContent>
//                   <Chip
//                     label={mealType}
//                     size="small"
//                     sx={{ mb: 1, textTransform: 'capitalize' }}
//                   />
//                   <Typography variant="subtitle1" gutterBottom>
//                     {day[mealType].name}
//                   </Typography>
//                   <MealNutritionInfo meal={day[mealType]} />
//                   <Button
//                     fullWidth
//                     variant="outlined"
//                     onClick={() => onMealSelect(mealType)}
//                   >
//                     Customize
//                   </Button>
//                 </CardContent>
//               </Card>
//             </motion.div>
//           </Grid>
//         ))}
//       </Grid>
//     </CardContent>
//   </Card>
// );

// const MealNutritionInfo = ({ meal }) => (
//   <Box sx={{ display: 'flex', gap: 2, mb: 2, color: 'text.secondary' }}>
//     <Typography variant="body2">
//       <AccessTime fontSize="small" /> {meal.time || '20'} mins
//     </Typography>
//     <Typography variant="body2">
//       {meal.calories} kcal
//     </Typography>
//     <Typography variant="body2">
//       {meal.protein}g protein
//     </Typography>
//   </Box>
// );

// const MealDialog = ({ open, onClose, selectedMeal, onMealSwap }) => {
//   const [alternatives, setAlternatives] = useState([]);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     const fetchAlternatives = async () => {
//       if (!selectedMeal) return;
//       setLoading(true);
//       try {
//         const response = await fetch(
//           `https://cosylab.iiitd.edu.in/recipe-search/recipe?search=${selectedMeal.name}`,
//           { headers: { 'x-api-key': 'cosylab' } }
//         );
//         const { payload: { data } } = await response.json();
//         setAlternatives(data.slice(0, 3));
//       } catch (error) {
//         console.error('Failed to fetch alternatives:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (open) fetchAlternatives();
//   }, [open, selectedMeal]);

//   return (
//     <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
//       <DialogTitle>
//         Alternatives for {selectedMeal?.name}
//       </DialogTitle>
//       <DialogContent dividers>
//         <Grid container spacing={3}>
//           {loading ? (
//             <CircularProgress sx={{ mx: 'auto', my: 4 }} />
//           ) : alternatives.map((recipe) => (
//             <Grid item xs={12} sm={6} key={recipe.Recipe_id}>
//               <Card>
//                 <CardMedia
//                   component="img"
//                   height="140"
//                   image={recipe.img_url}
//                   alt={recipe.Recipe_title}
//                 />
//                 <CardContent>
//                   <Typography gutterBottom variant="h6">
//                     {recipe.Recipe_title}
//                   </Typography>
//                   <MealNutritionInfo meal={{
//                     time: recipe.total_time,
//                     calories: recipe['Energy (kcal)'],
//                     protein: recipe['Protein (g)']
//                   }} />
//                   <Button
//                     fullWidth
//                     variant="contained"
//                     onClick={() => onMealSwap(selectedMeal, {
//                       id: recipe.Recipe_id,
//                       name: recipe.Recipe_title,
//                       calories: recipe['Energy (kcal)'],
//                       protein: recipe['Protein (g)'],
//                       time: recipe.total_time,
//                       image: recipe.img_url
//                     })}
//                   >
//                     Select Instead
//                   </Button>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </DialogContent>
//     </Dialog>
//   );
// };

// const MainContentArea = styled(Box)(({ theme }) => ({
//   flexGrow: 1,
//   height: '100vh',
//   overflow: 'auto',
//   marginLeft: '280px',
//   [theme.breakpoints.down('md')]: {
//     marginLeft: 0
//   }
// }));

// export default MealPlanner;

// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Today, MenuBook, ShoppingCart, Settings, Person,
//   Logout, RestaurantMenu, Favorite, AccessTime,
//   Close, Menu, ExpandMore, Edit, Add
// } from '@mui/icons-material';
// import {
//   Box, Grid, Card, CardContent, Typography, Button,
//   Dialog, DialogTitle, DialogContent, AppBar, Toolbar,
//   List, ListItem, ListItemText, IconButton, Avatar,
//   Chip, CardMedia, Divider, Collapse, TextField,
//   Tabs, Tab, Badge, useMediaQuery
// } from '@mui/material';
// import { createTheme, ThemeProvider, styled, alpha } from '@mui/material/styles';



// const theme = createTheme({
//   palette: {
//     primary: { main: '#2D3748' },
//     secondary: { main: '#E53E3E' },
//     success: { main: '#38A169' },
//     error: { main: '#E53E3E' },
//     background: { default: '#F7FAFC' },
//     text: { primary: '#2D3748', secondary: '#718096' }
//   },
//   typography: {
//     fontFamily: "'Inter', sans-serif",
//     h4: { fontWeight: 700 },
//     h6: { fontWeight: 600 },
//     body2: { color: '#718096' }
//   },
//   components: {
//     MuiCard: {
//       styleOverrides: {
//         root: {
//           borderRadius: '16px',
//           boxShadow: '0 8px 32px rgba(0, 0, 0, 0.05)',
//           transition: 'transform 0.2s ease, box-shadow 0.2s ease',
//           '&:hover': {
//             transform: 'translateY(-4px)',
//             boxShadow: '0 12px 40px rgba(0, 0, 0, 0.1)'
//           }
//         }
//       }
//     }
//   }
// });

// const StyledBadge = styled(Badge)(({ theme }) => ({
//   '& .MuiBadge-badge': {
//     right: 8,
//     top: 8,
//     border: `2px solid ${theme.palette.background.paper}`,
//     padding: '0 4px',
//     backgroundColor: theme.palette.secondary.main,
//     color: theme.palette.common.white
//   }
// }));

// const MealPlanner = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const [state, setState] = useState({
//     selectedTab: 0,
//     sidebarOpen: !isMobile,
//     expandedDay: null,
//     dialogOpen: false,
//     meals: []
//   });

//   // Mock data with enhanced structure
//   const mockMeals = [
//     {
//       day: "Monday",
//       date: "2024-03-18",
//       meals: {
//         breakfast: { 
//           name: "Avocado Toast", 
//           calories: 350, 
//           time: 15, 
//           protein: 12, 
//           carbs: 35, 
//           fat: 12,
//           img: "https://images.unsplash.com/photo-1557844352-761f2565b576?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Avocado', 'Whole Grain Bread', 'Cherry Tomatoes', 'Olive Oil']
//         },
//         lunch: { 
//           name: "Grilled Chicken Salad", 
//           calories: 450, 
//           time: 25, 
//           protein: 35, 
//           carbs: 20, 
//           fat: 18,
//           img: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Chicken Breast', 'Mixed Greens', 'Cucumber', 'Feta Cheese']
//         },
//         dinner: { 
//           name: "Salmon Bowl", 
//           calories: 500, 
//           time: 30, 
//           protein: 40, 
//           carbs: 45, 
//           fat: 22,
//           img: "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Salmon Fillet', 'Quinoa', 'Avocado', 'Edamame']
//         }
//       }
//     },
//     {
//       day: "Tuesday",
//       date: "2024-03-19",
//       meals: {
//         breakfast: { 
//           name: "Greek Yogurt Parfait", 
//           calories: 300, 
//           time: 10, 
//           protein: 20, 
//           carbs: 35, 
//           fat: 8,
//           img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Greek Yogurt', 'Granola', 'Mixed Berries', 'Honey']
//         },
//         lunch: { 
//           name: "Turkey Wrap", 
//           calories: 400, 
//           time: 20, 
//           protein: 30, 
//           carbs: 40, 
//           fat: 15,
//           img: "https://images.unsplash.com/photo-1572448862527-d3c904757de6?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Turkey Breast', 'Whole Wheat Tortilla', 'Spinach', 'Hummus']
//         },
//         dinner: { 
//           name: "Beef Stir-Fry", 
//           calories: 550, 
//           time: 35, 
//           protein: 38, 
//           carbs: 40, 
//           fat: 25,
//           img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Beef Strips', 'Broccoli', 'Bell Peppers', 'Soy Sauce']
//         }
//       }
//     },
//     {
//       day: "Wednesday",
//       date: "2024-03-20",
//       meals: {
//         breakfast: { 
//           name: "Smoothie Bowl", 
//           calories: 320, 
//           time: 15, 
//           protein: 15, 
//           carbs: 45, 
//           fat: 10,
//           img: "https://images.unsplash.com/photo-1497534446932-c925b458314e?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Banana', 'Spinach', 'Almond Milk', 'Chia Seeds']
//         },
//         lunch: { 
//           name: "Quinoa Salad", 
//           calories: 380, 
//           time: 25, 
//           protein: 18, 
//           carbs: 50, 
//           fat: 12,
//           img: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Quinoa', 'Cherry Tomatoes', 'Cucumber', 'Lemon Dressing']
//         },
//         dinner: { 
//           name: "Chicken Stir-Fry", 
//           calories: 480, 
//           time: 30, 
//           protein: 42, 
//           carbs: 35, 
//           fat: 20,
//           img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Chicken Breast', 'Zucchini', 'Carrots', 'Sesame Oil']
//         }
//       }
//     },
//     {
//       day: "Thursday",
//       date: "2024-03-21",
//       meals: {
//         breakfast: { 
//           name: "Protein Pancakes", 
//           calories: 380, 
//           time: 20, 
//           protein: 25, 
//           carbs: 40, 
//           fat: 10,
//           img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Oat Flour', 'Protein Powder', 'Egg Whites', 'Maple Syrup']
//         },
//         lunch: { 
//           name: "Lentil Soup", 
//           calories: 320, 
//           time: 25, 
//           protein: 18, 
//           carbs: 45, 
//           fat: 8,
//           img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Lentils', 'Carrots', 'Celery', 'Vegetable Broth']
//         },
//         dinner: { 
//           name: "Grilled Salmon", 
//           calories: 520, 
//           time: 30, 
//           protein: 45, 
//           carbs: 25, 
//           fat: 30,
//           img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Salmon Fillet', 'Asparagus', 'Lemon', 'Dill']
//         }
//       }
//     },
//     {
//       day: "Friday",
//       date: "2024-03-22",
//       meals: {
//         breakfast: { 
//           name: "Veggie Omelette", 
//           calories: 280, 
//           time: 15, 
//           protein: 22, 
//           carbs: 10, 
//           fat: 18,
//           img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Eggs', 'Spinach', 'Mushrooms', 'Feta Cheese']
//         },
//         lunch: { 
//           name: "Chicken Caesar Wrap", 
//           calories: 420, 
//           time: 20, 
//           protein: 35, 
//           carbs: 30, 
//           fat: 20,
//           img: "https://images.unsplash.com/photo-1572448862527-d3c904757de6?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Grilled Chicken', 'Romaine Lettuce', 'Parmesan', 'Caesar Dressing']
//         },
//         dinner: { 
//           name: "Shrimp Tacos", 
//           calories: 480, 
//           time: 35, 
//           protein: 40, 
//           carbs: 45, 
//           fat: 18,
//           img: "https://images.unsplash.com/photo-1615870216519-2f9fa5753765?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Shrimp', 'Corn Tortillas', 'Cabbage Slaw', 'Lime']
//         }
//       }
//     },
//     {
//       day: "Saturday",
//       date: "2024-03-23",
//       meals: {
//         breakfast: { 
//           name: "Chia Pudding", 
//           calories: 300, 
//           time: 10, 
//           protein: 12, 
//           carbs: 35, 
//           fat: 15,
//           img: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a7?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Chia Seeds', 'Almond Milk', 'Mango', 'Coconut Flakes']
//         },
//         lunch: { 
//           name: "Mediterranean Bowl", 
//           calories: 450, 
//           time: 25, 
//           protein: 25, 
//           carbs: 50, 
//           fat: 20,
//           img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Chickpeas', 'Cucumber', 'Olives', 'Tzatziki']
//         },
//         dinner: { 
//           name: "Steak & Veggies", 
//           calories: 580, 
//           time: 40, 
//           protein: 50, 
//           carbs: 30, 
//           fat: 35,
//           img: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Ribeye Steak', 'Sweet Potato', 'Broccoli', 'Garlic']
//         }
//       }
//     },
//     {
//       day: "Sunday",
//       date: "2024-03-24",
//       meals: {
//         breakfast: { 
//           name: "French Toast", 
//           calories: 380, 
//           time: 20, 
//           protein: 15, 
//           carbs: 45, 
//           fat: 12,
//           img: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Brioche Bread', 'Eggs', 'Cinnamon', 'Maple Syrup']
//         },
//         lunch: { 
//           name: "Burger & Fries", 
//           calories: 600, 
//           time: 30, 
//           protein: 40, 
//           carbs: 55, 
//           fat: 30,
//           img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Beef Patty', 'Whole Wheat Bun', 'Sweet Potato', 'Avocado']
//         },
//         dinner: { 
//           name: "Vegetable Curry", 
//           calories: 420, 
//           time: 35, 
//           protein: 18, 
//           carbs: 50, 
//           fat: 15,
//           img: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?auto=format&fit=crop&w=800&q=80",
//           ingredients: ['Coconut Milk', 'Cauliflower', 'Chickpeas', 'Curry Powder']
//         }
//       }
//     }
//   ];
//   useEffect(() => {
//     setState(prev => ({
//       ...prev,
//       meals: mockMeals,
//       sidebarOpen: !isMobile
//     }));
//   }, [isMobile]);

//   const handleTabChange = (event, newValue) => {
//     setState(prev => ({ ...prev, selectedTab: newValue }));
//   };

//   const toggleSidebar = () => {
//     setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
//   };

//   const handleDayExpand = (index) => {
//     setState(prev => ({
//       ...prev,
//       expandedDay: prev.expandedDay === index ? null : index
//     }));
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <ThemeProvider theme={theme}>
//       <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
//         {/* Animated Sidebar */}
//         <AnimatePresence>
//           {state.sidebarOpen && (
//             <motion.div
//               initial={{ x: -300 }}
//               animate={{ x: 0 }}
//               exit={{ x: -300 }}
//               transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//               style={{
//                 width: '280px',
//                 position: 'fixed',
//                 height: '100vh',
//                 zIndex: 1200,
//                 backgroundColor: theme.palette.primary.main,
//                 overflowY: 'auto'
//               }}
//             >
//               <Box sx={{ p: 3, color: 'white' }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
//                   <RestaurantMenu sx={{ 
//                     fontSize: 40, 
//                     color: 'secondary.main', 
//                     mr: 2,
//                     filter: 'drop-shadow(0 2px 4px rgba(229, 62, 62, 0.2))'
//                   }} />
//                   <Typography variant="h6" sx={{ 
//                     fontWeight: 700,
//                     textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
//                   }}>
//                     NutriPlan
//                   </Typography>
//                 </Box>

//                 <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />

//                 <Tabs
//                   value={state.selectedTab}
//                   onChange={handleTabChange}
//                   orientation="vertical"
//                   sx={{
//                     '& .MuiTabs-indicator': {
//                       backgroundColor: theme.palette.secondary.main,
//                       left: 0,
//                       width: '3px'
//                     }
//                   }}
//                 >
//                   {[
//                     { label: 'Meal Plan', icon: <Today /> },
//                     { label: 'Recipes', icon: <MenuBook />, path: '/today' },
//                     { label: 'Grocery List', icon: <ShoppingCart /> },
//                     { label: 'Settings', icon: <Settings />,path: '/settings' },
//                   ].map((tab, index) => (
//                     <Tab
//                       key={index}
//                       component={Link}
//                       to={tab.path}
//                       icon={tab.icon}
//                       label={tab.label}
//                       sx={{
//                         minHeight: 56,
//                         justifyContent: 'flex-start',
//                         '&.Mui-selected': {
//                           color: 'white',
//                           bgcolor: 'rgba(255,255,255,0.05)'
//                         }
//                       }}
//                     />
//                   ))}
//                 </Tabs>

//                 <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

//                 <Box sx={{ 
//                   p: 2, 
//                   borderRadius: 2, 
//                   bgcolor: 'rgba(255,255,255,0.05)',
//                   backdropFilter: 'blur(8px)'
//                 }}>
//                   <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                     <Avatar sx={{ 
//                       bgcolor: 'secondary.main', 
//                       mr: 2,
//                       width: 48,
//                       height: 48,
//                       fontSize: '1.25rem'
//                     }}>
//                       {user?.email?.[0].toUpperCase()}
//                     </Avatar>
//                     <Box>
//                       <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                         {user?.username || 'Guest User'}
//                       </Typography>
//                       <Typography variant="body2" sx={{ 
//                         color: 'rgba(255,255,255,0.7)',
//                         fontSize: '0.875rem'
//                       }}>
//                         {user?.email || 'guest@example.com'}
//                       </Typography>
//                     </Box>
//                   </Box>
//                   <Button
//                     fullWidth
//                     startIcon={<Logout sx={{ color: 'inherit' }} />}
//                     onClick={handleLogout}
//                     sx={{ 
//                       mt: 2, 
//                       color: 'white',
//                       '&:hover': {
//                         bgcolor: 'rgba(255,255,255,0.1)'
//                       }
//                     }}
//                   >
//                     Sign Out
//                   </Button>
//                 </Box>
//               </Box>
//             </motion.div>
//           )}
//         </AnimatePresence>

//         {/* Main Content Area */}
//         <Box sx={{
//           flexGrow: 1,
//           marginLeft: { md: state.sidebarOpen ? '280px' : 0 },
//           transition: 'margin 0.3s ease',
//           width: { md: state.sidebarOpen ? 'calc(100% - 280px)' : '100%' }
//         }}>
//           <AppBar 
//             position="static" 
//             color="inherit" 
//             elevation={0} 
//             sx={{ 
//               bgcolor: 'white',
//               boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)'
//             }}
//           >
//             <Toolbar sx={{ minHeight: 80 }}>
//               <IconButton
//                 onClick={toggleSidebar}
//                 sx={{ mr: 2, color: 'text.primary' }}
//               >
//                 <Menu />
//               </IconButton>
//               <Typography variant="h6" sx={{ 
//                 flexGrow: 1,
//                 fontWeight: 700,
//                 color: 'primary.main'
//               }}>
//                 Weekly Meal Plan
//               </Typography>
//               <Button
//                 variant="contained"
//                 color="secondary"
//                 startIcon={<Add />}
//                 onClick={() => setState(prev => ({ ...prev, dialogOpen: true }))}
//                 sx={{
//                   borderRadius: '12px',
//                   px: 3,
//                   py: 1,
//                   textTransform: 'none',
//                   boxShadow: '0 4px 12px rgba(229, 62, 62, 0.2)'
//                 }}
//               >
//                 New Meal
//               </Button>
//             </Toolbar>
//           </AppBar>

//           <Box sx={{ p: 3 }}>
//             <Grid container spacing={3}>
//               {state.meals.map((day, index) => (
//                 <Grid item xs={12} key={index}>
//                   <motion.div
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3, delay: index * 0.1 }}
//                   >
//                     <Card>
//                       <CardContent>
//                         <Box
//                           sx={{
//                             display: 'flex',
//                             alignItems: 'center',
//                             justifyContent: 'space-between',
//                             p: 2,
//                             borderRadius: 2,
//                             bgcolor: 'rgba(229, 62, 62, 0.03)',
//                             cursor: 'pointer',
//                             '&:hover': {
//                               bgcolor: 'rgba(229, 62, 62, 0.05)'
//                             }
//                           }}
//                           onClick={() => handleDayExpand(index)}
//                         >
//                           <Box>
//                             <Typography variant="h6" sx={{ fontWeight: 700 }}>
//                               {day.day}
//                             </Typography>
//                             <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//                               {day.date}
//                             </Typography>
//                           </Box>
//                           <ExpandMore sx={{
//                             transform: state.expandedDay === index ? 'rotate(180deg)' : 'none',
//                             transition: 'transform 0.3s',
//                             color: 'text.secondary'
//                           }} />
//                         </Box>

//                         <Collapse in={state.expandedDay === index}>
//                           <Grid container spacing={3} sx={{ mt: 1 }}>
//                             {Object.entries(day.meals).map(([mealType, meal]) => (
//                               <Grid item xs={12} md={4} key={mealType}>
//                                 <Card sx={{ position: 'relative' }}>
//                                   <StyledBadge badgeContent="New" color="secondary">
//                                     <CardMedia
//                                       component="img"
//                                       height="200"
//                                       image={meal.img}
//                                       alt={meal.name}
//                                       sx={{
//                                         objectFit: 'cover',
//                                         borderTopLeftRadius: '12px',
//                                         borderTopRightRadius: '12px'
//                                       }}
//                                     />
//                                   </StyledBadge>
//                                   <CardContent>
//                                     <Box sx={{ mb: 2 }}>
//                                       <Chip
//                                         label={mealType}
//                                         color="secondary"
//                                         size="small"
//                                         sx={{ 
//                                           textTransform: 'capitalize',
//                                           mb: 1.5
//                                         }}
//                                       />
//                                       <Typography variant="h6" gutterBottom>
//                                         {meal.name}
//                                       </Typography>
//                                     </Box>

//                                     <Box sx={{ 
//                                       display: 'grid', 
//                                       gridTemplateColumns: 'repeat(3, 1fr)',
//                                       gap: 2,
//                                       mb: 3
//                                     }}>
//                                       <NutritionLabel value={meal.calories} label="Calories" />
//                                       <NutritionLabel value={meal.protein} label="Protein" unit="g" />
//                                       <NutritionLabel value={meal.carbs} label="Carbs" unit="g" />
//                                       <NutritionLabel value={meal.fat} label="Fat" unit="g" />
//                                       <NutritionLabel value={meal.time} label="Prep Time" unit="min" />
//                                     </Box>

//                                     <Box sx={{ mb: 3 }}>
//                                       <Typography variant="subtitle2" gutterBottom>
//                                         Ingredients:
//                                       </Typography>
//                                       <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
//                                         {meal.ingredients.map((ingredient, idx) => (
//                                           <Chip
//                                             key={idx}
//                                             label={ingredient}
//                                             size="small"
//                                             variant="outlined"
//                                             sx={{ borderRadius: '6px' }}
//                                           />
//                                         ))}
//                                       </Box>
//                                     </Box>

//                                     <Button
//                                       fullWidth
//                                       variant="outlined"
//                                       color="secondary"
//                                       startIcon={<Edit />}
//                                       onClick={() => setState(prev => ({ ...prev, dialogOpen: true }))}
//                                     >
//                                       Customize Meal
//                                     </Button>
//                                   </CardContent>
//                                 </Card>
//                               </Grid>
//                             ))}
//                           </Grid>
//                         </Collapse>
//                       </CardContent>
//                     </Card>
//                   </motion.div>
//                 </Grid>
//               ))}
//             </Grid>
//           </Box>
//         </Box>

//         {/* Meal Customization Dialog */}
//         <Dialog
//           open={state.dialogOpen}
//           onClose={() => setState(prev => ({ ...prev, dialogOpen: false }))}
//           fullWidth
//           maxWidth="md"
//           PaperProps={{ sx: { borderRadius: '16px' } }}
//         >
//           <DialogTitle sx={{
//             bgcolor: 'primary.main',
//             color: 'white',
//             background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`
//           }}>
//             <Box display="flex" alignItems="center">
//               <RestaurantMenu sx={{ mr: 2, fontSize: 32 }} />
//               <Typography variant="h5">Customize Your Meal</Typography>
//             </Box>
//           </DialogTitle>
//           <DialogContent dividers sx={{ p: 3 }}>
//             <Grid container spacing={3}>
//               {[1, 2, 3].map((item) => (
//                 <Grid item xs={12} sm={6} key={item}>
//                   <Card>
//                     <CardMedia
//                       component="img"
//                       height="160"
//                       image={`https://source.unsplash.com/random/600x400?meal-${item}`}
//                       alt="Meal option"
//                       sx={{ borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
//                     />
//                     <CardContent>
//                       <Typography variant="h6" gutterBottom>
//                         Gourmet Bowl #{item}
//                       </Typography>
//                       <Box sx={{ 
//                         display: 'grid', 
//                         gridTemplateColumns: 'repeat(3, 1fr)',
//                         gap: 2,
//                         mb: 3
//                       }}>
//                         <NutritionLabel value="450" label="Calories" />
//                         <NutritionLabel value="32" label="Protein" unit="g" />
//                         <NutritionLabel value="25" label="Prep Time" unit="min" />
//                       </Box>
//                       <TextField
//                         fullWidth
//                         label="Special Instructions"
//                         multiline
//                         rows={2}
//                         sx={{ mb: 2 }}
//                       />
//                       <Button
//                         fullWidth
//                         variant="contained"
//                         color="secondary"
//                         startIcon={<Add />}
//                       >
//                         Add to Plan
//                       </Button>
//                     </CardContent>
//                   </Card>
//                 </Grid>
//               ))}
//             </Grid>
//           </DialogContent>
//         </Dialog>
//       </Box>
//     </ThemeProvider>
//   );
// };

// const NutritionLabel = ({ value, label, unit }) => (
//   <Box sx={{ textAlign: 'center' }}>
//     <Typography variant="body1" sx={{ 
//       fontWeight: 700,
//       color: 'text.primary'
//     }}>
//       {value}{unit && <span style={{ fontSize: '0.75em' }}>{unit}</span>}
//     </Typography>
//     <Typography variant="caption" sx={{ 
//       color: 'text.secondary',
//       textTransform: 'uppercase',
//       letterSpacing: '0.5px'
//     }}>
//       {label}
//     </Typography>
//   </Box>
// );

// export default MealPlanner;


// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate ,useLocation } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Box, Grid, Card, CardContent, Typography, Button,
//   Dialog, DialogTitle, DialogContent, AppBar, Toolbar,
//   IconButton, Avatar, Chip, CardMedia, Divider, Collapse,
//   Badge, useMediaQuery, CircularProgress, Alert, Tabs, Tab
// } from '@mui/material';
// import { styled } from '@mui/material/styles';
// import { useTheme } from '@mui/material/styles';
// import {
//   Today, MenuBook, ShoppingCart, Settings, Logout,
//   RestaurantMenu, ExpandMore, Edit, Add, Menu
// } from '@mui/icons-material';

// const StyledBadge = styled(Badge)(({ theme }) => ({
//   '& .MuiBadge-badge': {
//     right: 8,
//     top: 8,
//     border: `2px solid ${theme.palette.background.paper}`,
//     padding: '0 4px',
//     backgroundColor: theme.palette.secondary.main,
//     color: theme.palette.common.white
//   }
// }));

// const Dashboard = () => {
//   const theme = useTheme();
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const [state, setState] = useState({
//     sidebarOpen: !isMobile,
//     expandedDay: null,
//     replaceDialogOpen: false,
//     meals: [],
//     loading: true,
//     error: null,
//     selectedTab: 0,
//     selectedMeal: null,
//     replacementOptions: []
//   });


//   const transformMealData = (apiData) => {
//     if (!apiData?.meal_plan) {
//       console.error('Missing meal_plan in API response');
//       return [];
//     }

//     try {
//       return Object.entries(apiData.meal_plan).map(([dayKey, meals], index) => ({
//         day: dayKey,
//         date: new Date(Date.now() + index * 86400000).toISOString().split('T')[0],
//         meals: {
//           breakfast: {
//             name: meals.Breakfast?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Breakfast?.Calories) || 0,
//             time: parseInt(meals.Breakfast?.total_time) || 0,
//             img: meals.Breakfast?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Breakfast?.Region || 'Unknown',
//             recipeId: meals.Breakfast?.Recipe_id || ''
//           },
//           lunch: {
//             name: meals.Lunch?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Lunch?.Calories) || 0,
//             time: parseInt(meals.Lunch?.total_time) || 0,
//             img: meals.Lunch?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Lunch?.Region || 'Unknown',
//             recipeId: meals.Lunch?.Recipe_id || ''
//           },
//           dinner: {
//             name: meals.Dinner?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Dinner?.Calories) || 0,
//             time: parseInt(meals.Dinner?.total_time) || 0,
//             img: meals.Dinner?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Dinner?.Region || 'Unknown',
//             recipeId: meals.Dinner?.Recipe_id || ''
//           }
//         }
//       }));
//     } catch (error) {
//       console.error('Transformation error:', error);
//       return [];
//     }
//   };

//   // Provide default meal when data is missing

//   const fetchMealPlan = async () => {
//     try {
//       console.log('Starting meal plan fetch...');
//       setState(prev => ({ ...prev, loading: true, error: null }));

//       // First check if we have an existing meal plan
//       const mealPlanRes = await fetch('http://localhost:5000/api/mealplan', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       const mealPlanData = await mealPlanRes.json();
//       console.log('API response for meal plan:', mealPlanData);

//       // If we have meal data and it's an array with items, use it
//       if (mealPlanRes.ok && Array.isArray(mealPlanData) && mealPlanData.length > 0) {
//         console.log('Using existing meal plan:', mealPlanData);
//         setState(prev => ({
//           ...prev,
//           meals: mealPlanData,
//           loading: false
//         }));
//         return;
//       }

//       console.log('No existing meal plan, generating new one...');

//       // Fetch user preferences
//       const prefResponse = await fetch('http://localhost:5000/api/preferences', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!prefResponse.ok) {
//         throw new Error('Failed to fetch preferences: ' + await prefResponse.text());
//       }

//       const preferences = await prefResponse.json();
//       console.log('User preferences:', preferences);

//       // Make sure we have valid diet type
//       const dietType = preferences.diet?.toLowerCase() || 'anything';
//       const caloriesPerDay = preferences.nutritionGoals?.calories || 2000;

//       console.log(`Requesting meal plan with diet: ${dietType}, calories: ${caloriesPerDay}`);

//       // Call the external API
//       const mealResponse = await fetch('/external-api/meal-plan', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           diet_type: dietType,
//           calories_per_day: caloriesPerDay,
//           days: 7
//         })
//       });

//       if (!mealResponse.ok) {
//         const errorText = await mealResponse.text();
//         console.error('External API Error:', errorText);
//         try {
//           const errorData = JSON.parse(errorText);
//           throw new Error(`Failed to generate meal plan: ${errorData.message || 'Unknown error'}`);
//         } catch (e) {
//           throw new Error(`Failed to generate meal plan: ${errorText || 'Unknown error'}`);
//         }
//       }

//       const mealData = await mealResponse.json();
//       console.log('External API Response:', mealData);

//       if (!mealData.data) {
//         throw new Error('Invalid response from meal plan API');
//       }

//       const transformed = transformMealData(mealData.data);
//       console.log('Transformed meal data:', transformed);

//       if (transformed.length === 0) {
//         throw new Error('Failed to transform meal data');
//       }

//       // Save the meal plan to our backend
//       const saveResponse = await fetch('http://localhost:5000/api/mealplan', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           dietType: dietType,
//           meals: transformed
//         })
//       });

//       if (!saveResponse.ok) {
//         const errorText = await saveResponse.text();
//         console.error('Save failed:', errorText);
//         throw new Error('Failed to save meal plan');
//       }

//       console.log('Meal plan saved successfully');
//       setState(prev => ({ ...prev, meals: transformed, loading: false }));
//     } catch (err) {
//       console.error('Error in fetchMealPlan:', err);
//       setState(prev => ({
//         ...prev,
//         loading: false,
//         error: err.message || 'An unknown error occurred'
//       }));
//     }
//   };
//   const handleReplaceClick = async (dayIndex, mealType) => {
//     try {
//       setState(prev => ({ ...prev, loading: true }));

//       // Get user preferences
//       const prefResponse = await fetch('http://localhost:5000/api/preferences', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!prefResponse.ok) {
//         throw new Error('Failed to fetch preferences');
//       }

//       const preferences = await prefResponse.json();
//       const diet = preferences.diet?.toLowerCase() || 'anything';

//       console.log(`Fetching replacement options for diet: ${diet}`);

//       // Make the API request with the correct URL format
//       const response = await fetch(
//         `/external-api/recipe-diet/recipe-diet?diet=${encodeURIComponent(diet)}&limit=500`,
//         {
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('API Error Response:', errorText);
//         throw new Error(`API returned ${response.status}: ${errorText}`);
//       }

//       const data = await response.json();
//       console.log('Replacement options response:', data);

//       if (!data || !data.data || !Array.isArray(data.data)) {
//         throw new Error('Invalid response format from recipe API');
//       }

//       setState(prev => ({
//         ...prev,
//         selectedMeal: { dayIndex, mealType },
//         replacementOptions: data.data,
//         replaceDialogOpen: true,
//         loading: false
//       }));
//     } catch (err) {
//       console.error('Error in handleReplaceClick:', err);
//       setState(prev => ({
//         ...prev,
//         error: `Failed to load replacement options: ${err.message}`,
//         loading: false
//       }));
//     }
//   };
 

//   const handleMealReplace = async (recipe) => {
//     try {
//       const { dayIndex, mealType } = state.selectedMeal;
      
//       // Log the recipe object to debug available fields
//       console.log('Recipe selected for replacement:', recipe);
      
//       let recipeId = recipe.Recipe_id || '';
      
//       // If Recipe_id is not available, try to fetch it by title
//       if (!recipeId && recipe.Recipe_title) {
//         try {
//           console.log(`Fetching recipe ID for ${recipe.Recipe_title}`);
//           const encodedTitle = encodeURIComponent(recipe.Recipe_title);
//           const response = await fetch(
//             `/external-api//recipe-bytitle/recipeByTitle?title=${encodedTitle}`, 
//             {
//               headers: {
//                 'Authorization': `Bearer ${localStorage.getItem('token')}`
//               }
//             }
//           );
          
//           if (response.ok) {
//             const data = await response.json();
//             console.log('Recipe by title response:', data);
            
//             // Extract recipe ID from response if available
//             if (data && data.data && data.data.length > 0) {
//               recipeId = data.data[0].Recipe_id || '';
//               console.log(`Found recipe ID: ${recipeId}`);
//             }
//           } else {
//             console.error('Failed to fetch recipe by title');
//           }
//         } catch (error) {
//           console.error('Error fetching recipe by title:', error);
//         }
//       }
      
//       const newMeal = {
//         name: recipe.Recipe_title,
//         calories: parseFloat(recipe.Calories),
//         time: parseInt(recipe.prep_time) + parseInt(recipe.cook_time),
//         img: recipe.img_url,
//         region: recipe.Region,
//         recipeId: recipeId
//       };
  
//       await fetch(`http://localhost:5000/api/mealplan/${dayIndex}/${mealType}`, {
//         method: 'PATCH',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(newMeal)
//       });
  
//       const updatedMeals = state.meals.map((day, idx) =>
//         idx === dayIndex ? {
//           ...day,
//           meals: { ...day.meals, [mealType]: newMeal }
//         } : day
//       );
  
//       setState(prev => ({
//         ...prev,
//         meals: updatedMeals,
//         replaceDialogOpen: false,
//         selectedMeal: null
//       }));
//     } catch (err) {
//       console.error('Error replacing meal:', err);
//       setState(prev => ({ ...prev, error: 'Failed to update meal' }));
//     }
//   };
//   useEffect(() => { fetchMealPlan(); }, []);

  

//   const handleDayExpand = (index) => {
//     setState(prev => ({
//       ...prev,
//       expandedDay: prev.expandedDay === index ? null : index
//     }));
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };
//   const location = useLocation();

//   const handleTabChange = (event, newValue) => {
//     setState(prev => ({ ...prev, selectedTab: newValue }));
//   };

//   const toggleSidebar = () => {
//     setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
//   };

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
//         <Button variant="contained" onClick={() => window.location.reload()}>
//           Try Again
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
//       <AnimatePresence>
//         {state.sidebarOpen && (
//           <motion.div
//             initial={{ x: -300 }}
//             animate={{ x: 0 }}
//             exit={{ x: -300 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             style={{
//               width: '280px',
//               position: 'fixed',
//               height: '100vh',
//               zIndex: 1200,
//               backgroundColor: 'white',
//               boxShadow: 3,
//               overflowY: 'auto'
//             }}
//           >
//             <Box sx={{ p: 3 }}>
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 4 }}>
//                 <RestaurantMenu sx={{ fontSize: 40, color: 'secondary.main', mr: 2 }} />
//                 <Typography variant="h6" sx={{ fontWeight: 700 }}>NutriPlan</Typography>
//               </Box>

//               <Divider sx={{ mb: 3 }} />

//               <Tabs
//                 value={location.pathname}
//                 orientation="vertical"
//                 sx={{
//                   '& .MuiTabs-indicator': {
//                     backgroundColor: 'secondary.main',
//                     left: 0,
//                     width: '3px'
//                   }
//                 }}
//               >
//                 {[
//                   { label: 'Meal Plan', icon: <Today />, path: '/dashboard' },
//                   { label: 'Today Meal', icon: <MenuBook />, path: '/today' },
//                   { label: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
//                   { label: 'Settings', icon: <Settings />, path: '/settings' },
//                 ].map((tab) => (
//                   <Tab
//                     key={tab.path}
//                     component={Link}
//                     to={tab.path}
//                     value={tab.path}
                    
//                     iconPosition="start"
//                     label={
//                       <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                         {tab.icon}
//                         <span style={{ marginLeft: 8 }}>{tab.label}</span>
//                       </Box>
//                     }
//                     sx={{
//                       minHeight: 56,
//                       justifyContent: 'flex-start',
//                       '&.Mui-selected': {
//                         color: 'secondary.main',
//                         backgroundColor: 'action.selected'
//                       },
//                       '&:hover': {
//                         backgroundColor: 'action.hover'
//                       }
//                     }}
//                   />
//                 ))}
//               </Tabs>

//               <Divider sx={{ my: 3 }} />

//               <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'grey.100' }}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                   <Avatar sx={{ bgcolor: 'secondary.main', mr: 2, width: 48, height: 48 }}>
//                     {user?.email?.[0].toUpperCase()}
//                   </Avatar>
//                   <Box>
//                     <Typography variant="body1" sx={{ fontWeight: 500 }}>
//                       {user?.username || 'Guest User'}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {user?.email || 'guest@example.com'}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Button
//                   fullWidth
//                   startIcon={<Logout />}
//                   onClick={handleLogout}
//                   variant="outlined"
//                   color="error"
//                 >
//                   Sign Out
//                 </Button>
//               </Box>
//             </Box>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Box sx={{
//         flexGrow: 1,
//         marginLeft: { md: state.sidebarOpen ? '280px' : 0 },
//         transition: 'margin 0.3s ease',
//         width: { md: state.sidebarOpen ? 'calc(100% - 280px)' : '100%' }
//       }}>
//         <AppBar position="static" color="inherit" elevation={0}>
//           <Toolbar sx={{ minHeight: 80 }}>
//             <IconButton onClick={toggleSidebar} sx={{ mr: 2, color: 'text.primary' }}>
//               <Menu />
//             </IconButton>
//             <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700 }}>
//               Weekly Meal Plan
//             </Typography>
//           </Toolbar>
//         </AppBar>

//         <Box sx={{ p: 3 }}>
//           <Grid container spacing={3}>
//             {state.meals.map((day, index) => (
//               <Grid item xs={12} key={index}>
//                 <motion.div
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   transition={{ duration: 0.3, delay: index * 0.1 }}
//                 >
//                   <Card>
//                     <CardContent>
//                       <Box
//                         sx={{
//                           display: 'flex',
//                           alignItems: 'center',
//                           justifyContent: 'space-between',
//                           p: 2,
//                           borderRadius: 2,
//                           bgcolor: 'action.hover',
//                           cursor: 'pointer',
//                         }}
//                         onClick={() => handleDayExpand(index)}
//                       >
//                         <Box>
//                           <Typography variant="h6">{day.day}</Typography>
//                           <Typography variant="body2" color="text.secondary">
//                             {day.date}
//                           </Typography>
//                         </Box>
//                         <ExpandMore sx={{
//                           transform: state.expandedDay === index ? 'rotate(180deg)' : 'none',
//                           transition: 'transform 0.3s'
//                         }} />
//                       </Box>

//                       <Collapse in={state.expandedDay === index}>
//                         <Grid container spacing={3} sx={{ mt: 1 }}>
//                           {Object.entries(day.meals).map(([mealType, meal]) => (
//                             <Grid item xs={12} md={4} key={mealType}>
//                               <Card>
//                                 <StyledBadge badgeContent="New">
//                                   <CardMedia
//                                     component="img"
//                                     height="200"
//                                     image={meal.img}
//                                     alt={meal.name}
//                                     sx={{ objectFit: 'cover' }}
//                                   />
//                                 </StyledBadge>
//                                 <CardContent>
//                                   <Chip label={mealType} color="secondary" sx={{ mb: 2 }} />
//                                   <Typography variant="h6" gutterBottom>
//                                     {meal.name}
//                                   </Typography>
//                                   <Grid container spacing={1} sx={{ mb: 2 }}>
//                                     <Grid item xs={4}>
//                                       <Typography variant="body2">
//                                         {meal.calories} kcal
//                                       </Typography>
//                                     </Grid>
//                                     <Grid item xs={4}>
//                                       <Typography variant="body2">
//                                         {meal.time} mins
//                                       </Typography>
//                                     </Grid>
//                                     <Grid item xs={4}>
//                                       <Typography variant="body2">
//                                         {meal.region}
//                                       </Typography>
//                                     </Grid>
//                                   </Grid>
//                                   <Button
//                                     fullWidth
//                                     variant="outlined"
//                                     color="secondary"
//                                     startIcon={<Edit />}
//                                     onClick={() => handleReplaceClick(index, mealType)}
//                                   >
//                                     Replace
//                                   </Button>
//                                 </CardContent>
//                               </Card>
//                             </Grid>
//                           ))}
//                         </Grid>
//                       </Collapse>
//                     </CardContent>
//                   </Card>
//                 </motion.div>
//               </Grid>
//             ))}
//           </Grid>
//         </Box>
//       </Box>
//       <Dialog
//         open={state.replaceDialogOpen}
//         onClose={() => setState(prev => ({ ...prev, replaceDialogOpen: false }))}
//         fullWidth
//         maxWidth="md"
//       >
//         <DialogTitle>Choose Replacement Meal</DialogTitle>
//         <DialogContent dividers>
//           {state.loading ? (
//             <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
//               <CircularProgress size={40} />
//             </Box>
//           ) : state.error ? (
//             <Alert severity="error" sx={{ mb: 2 }}>
//               {state.error}
//               <Button
//                 sx={{ mt: 2 }}
//                 variant="outlined"
//                 onClick={() => setState(prev => ({ ...prev, error: null }))}
//               >
//                 Clear Error
//               </Button>
//             </Alert>
//           ) : state.replacementOptions.length === 0 ? (
//             <Typography>No replacement options available.</Typography>
//           ) : (
//             <Grid container spacing={3}>
//               {state.replacementOptions.map((recipe, idx) => (
//                 <Grid item xs={12} sm={6} md={4} key={idx}>
//                   <Card>
//                     <CardMedia
//                       component="img"
//                       height="140"
//                       image={recipe.img_url || 'https://via.placeholder.com/300x200'}
//                       alt={recipe.Recipe_title}
//                     />
//                     <CardContent>
//                       <Typography variant="h6">{recipe.Recipe_title}</Typography>
//                       <Typography>Calories: {recipe.Calories}</Typography>
//                       <Typography>
//                         Time: {parseInt(recipe.prep_time || 0) + parseInt(recipe.cook_time || 0)} mins
//                       </Typography>
//                       <Button
//                         variant="contained"
//                         onClick={() => handleMealReplace(recipe)}
//                         sx={{ mt: 2 }}
//                       >
//                         Select
//                       </Button>
//                     </CardContent>
//                   </Card>
//                 </Grid>
//               ))}
//             </Grid>
//           )}
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// };

// export default Dashboard;


// import React, { useState, useEffect } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { motion, AnimatePresence } from 'framer-motion';
// import {
//   Box, Grid, Card, CardContent, Typography, Button, Dialog, DialogTitle,
//   DialogContent, AppBar, Toolbar, IconButton, Avatar, Chip, CardMedia,
//   Divider, Collapse, Badge, useMediaQuery, CircularProgress, Alert,
//   Tabs, Tab, Paper, LinearProgress, Container, useTheme
// } from '@mui/material';
// import { styled, alpha } from '@mui/material/styles';
// import {
//   Today, MenuBook, ShoppingCart, Settings, Logout, RestaurantMenu,
//   ExpandMore, Edit, Menu, LocalDining, AccessTime, Public, ArrowBack
// } from '@mui/icons-material';

// // Enhanced styled components
// const StyledBadge = styled(Badge)(({ theme }) => ({
//   '& .MuiBadge-badge': {
//     right: 12,
//     top: 12,
//     border: `2px solid ${theme.palette.background.paper}`,
//     padding: '0 6px',
//     backgroundColor: theme.palette.success.main,
//     color: theme.palette.common.white,
//     fontWeight: 'bold',
//     boxShadow: theme.shadows[2]
//   }
// }));

// const MealCard = styled(Card)(({ theme }) => ({
//   height: '100%',
//   display: 'flex',
//   flexDirection: 'column',
//   transition: 'transform 0.3s, box-shadow 0.3s',
//   '&:hover': {
//     transform: 'translateY(-4px)',
//     boxShadow: theme.shadows[10]
//   },
//   borderRadius: 12,
//   overflow: 'hidden'
// }));

// const DayCard = styled(Card)(({ theme }) => ({
//   borderRadius: 12,
//   marginBottom: theme.spacing(3),
//   overflow: 'hidden',
//   border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
//   boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
// }));

// const DayHeader = styled(Box)(({ theme, isExpanded }) => ({
//   display: 'flex',
//   alignItems: 'center',
//   justifyContent: 'space-between',
//   padding: theme.spacing(2, 3),
//   borderRadius: '12px 12px 0 0',
//   backgroundColor: isExpanded ? alpha(theme.palette.primary.main, 0.08) : alpha(theme.palette.grey[100], 0.7),
//   cursor: 'pointer',
//   transition: 'background-color 0.3s ease',
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.primary.main, 0.12)
//   }
// }));

// const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
//   height: 180,
//   transition: 'transform 0.6s',
//   '&:hover': {
//     transform: 'scale(1.05)'
//   }
// }));

// const MealTypeChip = styled(Chip)(({ theme, mealtype }) => {
//   const colors = {
//     breakfast: theme.palette.info.main,
//     lunch: theme.palette.warning.main,
//     dinner: theme.palette.secondary.main
//   };
  
//   return {
//     fontWeight: 600,
//     color: theme.palette.getContrastText(colors[mealtype] || theme.palette.primary.main),
//     backgroundColor: colors[mealtype] || theme.palette.primary.main,
//     padding: theme.spacing(0.5, 1),
//     '& .MuiChip-label': {
//       padding: theme.spacing(0.5, 1),
//     }
//   };
// });

// const MealInfoItem = styled(Box)(({ theme }) => ({
//   display: 'flex',
//   alignItems: 'center',
//   marginBottom: theme.spacing(1),
//   '& .MuiSvgIcon-root': {
//     marginRight: theme.spacing(1),
//     color: theme.palette.text.secondary,
//     fontSize: '1.2rem'
//   },
//   '& .MuiTypography-root': {
//     fontWeight: 500
//   }
// }));

// const NavTab = styled(Tab)(({ theme }) => ({
//   minHeight: 60,
//   justifyContent: 'flex-start',
//   borderRadius: theme.spacing(1),
//   marginBottom: theme.spacing(0.5),
//   paddingLeft: theme.spacing(2),
//   '&.Mui-selected': {
//     color: theme.palette.primary.main,
//     backgroundColor: alpha(theme.palette.primary.main, 0.08),
//     fontWeight: 600
//   },
//   '&:hover': {
//     backgroundColor: alpha(theme.palette.action.hover, 0.8)
//   },
//   transition: 'background-color 0.3s ease'
// }));

// const UserCard = styled(Paper)(({ theme }) => ({
//   padding: theme.spacing(2.5),
//   borderRadius: theme.spacing(2),
//   backgroundColor: alpha(theme.palette.background.paper, 0.9),
//   boxShadow: theme.shadows[3],
//   marginTop: theme.spacing(4)
// }));

// const Dashboard = () => {
//   const theme = useTheme();
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const isMobile = useMediaQuery(theme.breakpoints.down('md'));
//   const [state, setState] = useState({
//     sidebarOpen: !isMobile,
//     expandedDay: 0, // Start with first day expanded
//     replaceDialogOpen: false,
//     meals: [],
//     loading: true,
//     error: null,
//     selectedTab: 0,
//     selectedMeal: null,
//     replacementOptions: []
//   });

//   const transformMealData = (apiData) => {
//     if (!apiData?.meal_plan) {
//       console.error('Missing meal_plan in API response');
//       return [];
//     }

//     try {
//       return Object.entries(apiData.meal_plan).map(([dayKey, meals], index) => ({
//         day: dayKey,
//         date: new Date(Date.now() + index * 86400000).toISOString().split('T')[0],
//         meals: {
//           breakfast: {
//             name: meals.Breakfast?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Breakfast?.Calories) || 0,
//             time: parseInt(meals.Breakfast?.total_time) || 0,
//             img: meals.Breakfast?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Breakfast?.Region || 'Unknown',
//             recipeId: meals.Breakfast?.Recipe_id || ''
//           },
//           lunch: {
//             name: meals.Lunch?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Lunch?.Calories) || 0,
//             time: parseInt(meals.Lunch?.total_time) || 0,
//             img: meals.Lunch?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Lunch?.Region || 'Unknown',
//             recipeId: meals.Lunch?.Recipe_id || ''
//           },
//           dinner: {
//             name: meals.Dinner?.Recipe_title || 'Meal not available',
//             calories: parseFloat(meals.Dinner?.Calories) || 0,
//             time: parseInt(meals.Dinner?.total_time) || 0,
//             img: meals.Dinner?.img_url || 'https://via.placeholder.com/300x200',
//             region: meals.Dinner?.Region || 'Unknown',
//             recipeId: meals.Dinner?.Recipe_id || ''
//           }
//         }
//       }));
//     } catch (error) {
//       console.error('Transformation error:', error);
//       return [];
//     }
//   };

//   const fetchMealPlan = async () => {
//     try {
//       console.log('Starting meal plan fetch...');
//       setState(prev => ({ ...prev, loading: true, error: null }));

//       // First check if we have an existing meal plan
//       const mealPlanRes = await fetch('/api/mealplan', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       const mealPlanData = await mealPlanRes.json();
//       console.log('API response for meal plan:', mealPlanData);

//       // If we have meal data and it's an array with items, use it
//       if (mealPlanRes.ok && Array.isArray(mealPlanData) && mealPlanData.length > 0) {
//         console.log('Using existing meal plan:', mealPlanData);
//         setState(prev => ({
//           ...prev,
//           meals: mealPlanData,
//           loading: false
//         }));
//         return;
//       }

//       console.log('No existing meal plan, generating new one...');

//       // Fetch user preferences
//       const prefResponse = await fetch('/api/preferences', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!prefResponse.ok) {
//         throw new Error('Failed to fetch preferences: ' + await prefResponse.text());
//       }

//       const preferences = await prefResponse.json();
//       console.log('User preferences:', preferences);

//       // Make sure we have valid diet type
//       const dietType = preferences.diet?.toLowerCase() || 'anything';
//       const caloriesPerDay = preferences.nutritionGoals?.calories || 2000;

//       console.log(`Requesting meal plan with diet: ${dietType}, calories: ${caloriesPerDay}`);

//       // Call the external API
//       const mealResponse = await fetch('/external-api/meal-plan', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           diet_type: dietType,
//           calories_per_day: caloriesPerDay,
//           days: 7
//         })
//       });

//       if (!mealResponse.ok) {
//         const errorText = await mealResponse.text();
//         console.error('External API Error:', errorText);
//         try {
//           const errorData = JSON.parse(errorText);
//           throw new Error(`Failed to generate meal plan: ${errorData.message || 'Unknown error'}`);
//         } catch (e) {
//           throw new Error(`Failed to generate meal plan: ${errorText || 'Unknown error'}`);
//         }
//       }

//       const mealData = await mealResponse.json();
//       console.log('External API Response:', mealData);

//       if (!mealData.data) {
//         throw new Error('Invalid response from meal plan API');
//       }

//       const transformed = transformMealData(mealData.data);
//       console.log('Transformed meal data:', transformed);

//       if (transformed.length === 0) {
//         throw new Error('Failed to transform meal data');
//       }

//       // Save the meal plan to our backend
//       const saveResponse = await fetch('/api/mealplan', {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//           dietType: dietType,
//           meals: transformed
//         })
//       });

//       if (!saveResponse.ok) {
//         const errorText = await saveResponse.text();
//         console.error('Save failed:', errorText);
//         throw new Error('Failed to save meal plan');
//       }

//       console.log('Meal plan saved successfully');
//       setState(prev => ({ ...prev, meals: transformed, loading: false }));
//     } catch (err) {
//       console.error('Error in fetchMealPlan:', err);
//       setState(prev => ({
//         ...prev,
//         loading: false,
//         error: err.message || 'An unknown error occurred'
//       }));
//     }
//   };

//   const handleReplaceClick = async (dayIndex, mealType) => {
//     try {
//       setState(prev => ({ ...prev, loading: true }));

//       // Get user preferences
//       const prefResponse = await fetch('/api/preferences', {
//         headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//       });

//       if (!prefResponse.ok) {
//         throw new Error('Failed to fetch preferences');
//       }

//       const preferences = await prefResponse.json();
//       const diet = preferences.diet?.toLowerCase() || 'anything';

//       console.log(`Fetching replacement options for diet: ${diet}`);

//       // Make the API request with the correct URL format
//       const response = await fetch(
//         `/external-api/recipe-diet/recipe-diet?diet=${encodeURIComponent(diet)}&limit=500`,
//         {
//           headers: {
//             'Authorization': `Bearer ${localStorage.getItem('token')}`
//           }
//         }
//       );

//       if (!response.ok) {
//         const errorText = await response.text();
//         console.error('API Error Response:', errorText);
//         throw new Error(`API returned ${response.status}: ${errorText}`);
//       }

//       const data = await response.json();
//       console.log('Replacement options response:', data);

//       if (!data || !data.data || !Array.isArray(data.data)) {
//         throw new Error('Invalid response format from recipe API');
//       }

//       setState(prev => ({
//         ...prev,
//         selectedMeal: { dayIndex, mealType },
//         replacementOptions: data.data,
//         replaceDialogOpen: true,
//         loading: false
//       }));
//     } catch (err) {
//       console.error('Error in handleReplaceClick:', err);
//       setState(prev => ({
//         ...prev,
//         error: `Failed to load replacement options: ${err.message}`,
//         loading: false
//       }));
//     }
//   };

//   const handleMealReplace = async (recipe) => {
//     try {
//       const { dayIndex, mealType } = state.selectedMeal;
      
//       // Log the recipe object to debug available fields
//       console.log('Recipe selected for replacement:', recipe);
      
//       let recipeId = recipe.Recipe_id || '';
      
//       // If Recipe_id is not available, try to fetch it by title
//       if (!recipeId && recipe.Recipe_title) {
//         try {
//           console.log(`Fetching recipe ID for ${recipe.Recipe_title}`);
//           const encodedTitle = encodeURIComponent(recipe.Recipe_title);
//           const response = await fetch(
//             `/external-api//recipe-bytitle/recipeByTitle?title=${encodedTitle}`, 
//             {
//               headers: {
//                 'Authorization': `Bearer ${localStorage.getItem('token')}`
//               }
//             }
//           );
          
//           if (response.ok) {
//             const data = await response.json();
//             console.log('Recipe by title response:', data);
            
//             // Extract recipe ID from response if available
//             if (data && data.data && data.data.length > 0) {
//               recipeId = data.data[0].Recipe_id || '';
//               console.log(`Found recipe ID: ${recipeId}`);
//             }
//           } else {
//             console.error('Failed to fetch recipe by title');
//           }
//         } catch (error) {
//           console.error('Error fetching recipe by title:', error);
//         }
//       }
      
//       const newMeal = {
//         name: recipe.Recipe_title,
//         calories: parseFloat(recipe.Calories),
//         time: parseInt(recipe.prep_time) + parseInt(recipe.cook_time),
//         img: recipe.img_url,
//         region: recipe.Region,
//         recipeId: recipeId
//       };
  
//       await fetch(`/api/mealplan/${dayIndex}/${mealType}`, {
//         method: 'PATCH',
//         headers: {
//           'Authorization': `Bearer ${localStorage.getItem('token')}`,
//           'Content-Type': 'application/json'
//         },
//         body: JSON.stringify(newMeal)
//       });
  
//       const updatedMeals = state.meals.map((day, idx) =>
//         idx === dayIndex ? {
//           ...day,
//           meals: { ...day.meals, [mealType]: newMeal }
//         } : day
//       );
  
//       setState(prev => ({
//         ...prev,
//         meals: updatedMeals,
//         replaceDialogOpen: false,
//         selectedMeal: null
//       }));
//     } catch (err) {
//       console.error('Error replacing meal:', err);
//       setState(prev => ({ ...prev, error: 'Failed to update meal' }));
//     }
//   };

//   useEffect(() => { fetchMealPlan(); }, []);

//   const handleDayExpand = (index) => {
//     setState(prev => ({
//       ...prev,
//       expandedDay: prev.expandedDay === index ? null : index
//     }));
//   };

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };
  

//   const handleTabChange = (event, newValue) => {
//     setState(prev => ({ ...prev, selectedTab: newValue }));
//   };

//   const toggleSidebar = () => {
//     setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
//   };

//   // Format the day properly
//   const formatDate = (dateString) => {
//     const options = { weekday: 'long', month: 'short', day: 'numeric' };
//     return new Date(dateString).toLocaleDateString('en-US', options);
//   };

//   // Get appropriate icon for meal property
//   const getMealIcon = (type) => {
//     switch(type) {
//       case 'calories': return <LocalDining fontSize="small" />;
//       case 'time': return <AccessTime fontSize="small" />;
//       case 'region': return <Public fontSize="small" />;
//       default: return null;
//     }
//   };

//   if (state.loading) {
//     return (
//       <Box sx={{ 
//         display: 'flex',
//         flexDirection: 'column',
//         justifyContent: 'center',
//         alignItems: 'center',
//         height: '100vh',
//         bgcolor: 'background.default'
//       }}>
//         <CircularProgress size={60} thickness={4} color="primary" />
//         <Typography variant="h6" color="text.secondary" sx={{ mt: 3 }}>
//           Preparing your meal plan...
//         </Typography>
//         <Box sx={{ width: '300px', mt: 3 }}>
//           <LinearProgress color="secondary" />
//         </Box>
//       </Box>
//     );
//   }

//   if (state.error) {
//     return (
//       <Box sx={{ 
//         p: 4,
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//         justifyContent: 'center',
//         height: '100vh'
//       }}>
//         <Alert 
//           severity="error" 
//           variant="filled"
//           sx={{ 
//             mb: 3, 
//             width: '100%', 
//             maxWidth: 500,
//             borderRadius: 2
//           }}
//         >
//           {state.error}
//         </Alert>
//         <Button 
//           variant="contained" 
//           onClick={() => window.location.reload()}
//           startIcon={<RestaurantMenu />}
//           size="large"
//           sx={{ borderRadius: 2 }}
//         >
//           Try Again
//         </Button>
//       </Box>
//     );
//   }

//   return (
//     <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
//       <AnimatePresence>
//         {state.sidebarOpen && (
//           <motion.div
//             initial={{ x: -300 }}
//             animate={{ x: 0 }}
//             exit={{ x: -300 }}
//             transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//             style={{
//               width: '280px',
//               position: 'fixed',
//               height: '100vh',
//               zIndex: 1200,
//               backgroundColor: theme.palette.background.paper,
//               boxShadow: theme.shadows[3],
//               overflowY: 'auto'
//             }}
//           >
//             <Box sx={{ p: 3 }}>
//               <Box sx={{ 
//                 display: 'flex', 
//                 alignItems: 'center', 
//                 mb: 4,
//                 p: 1,
//                 borderRadius: 2,
//                 bgcolor: alpha(theme.palette.primary.main, 0.08)
//               }}>
//                 <RestaurantMenu 
//                   sx={{ 
//                     fontSize: 40, 
//                     color: 'primary.main', 
//                     mr: 2,
//                     animation: 'pulse 2s infinite ease-in-out',
//                     '@keyframes pulse': {
//                       '0%': { opacity: 0.7 },
//                       '50%': { opacity: 1 },
//                       '100%': { opacity: 0.7 }
//                     }
//                   }} 
//                 />
//                 <Typography variant="h5" sx={{ fontWeight: 700, color: 'primary.main' }}>
//                   NutriPlan
//                 </Typography>
//               </Box>

//               <Divider sx={{ mb: 3 }} />

//               <Tabs
//                 value={location.pathname}
//                 orientation="vertical"
//                 sx={{
//                   '& .MuiTabs-indicator': {
//                     display: 'none'
//                   }
//                 }}
//               >
//                 {[
//                   { label: 'Meal Plan', icon: <Today />, path: '/dashboard' },
//                   { label: 'Today Meal', icon: <MenuBook />, path: '/today' },
//                   { label: 'Grocery List', icon: <ShoppingCart />, path: '/grocery' },
//                   { label: 'Settings', icon: <Settings />, path: '/settings' },
//                 ].map((tab) => (
//                   <NavTab
//                     key={tab.path}
//                     component={Link}
//                     to={tab.path}
//                     value={tab.path}
//                     icon={tab.icon}
//                     iconPosition="start"
//                     label={tab.label}
//                   />
//                 ))}
//               </Tabs>

//               <Divider sx={{ my: 3 }} />

//               <UserCard elevation={4}>
//                 <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                   <Avatar 
//                     sx={{ 
//                       bgcolor: 'primary.main', 
//                       mr: 2, 
//                       width: 52, 
//                       height: 52,
//                       boxShadow: 2
//                     }}
//                   >
//                     {user?.email?.[0].toUpperCase()}
//                   </Avatar>
//                   <Box>
//                     <Typography variant="body1" sx={{ fontWeight: 600 }}>
//                       {user?.username || 'Guest User'}
//                     </Typography>
//                     <Typography variant="body2" color="text.secondary">
//                       {user?.email || 'guest@example.com'}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Button
//                   fullWidth
//                   startIcon={<Logout />}
//                   onClick={handleLogout}
//                   variant="contained"
//                   color="error"
//                   sx={{ 
//                     borderRadius: 2,
//                     mt: 1,
//                     py: 1,
//                     fontWeight: 600
//                   }}
//                 >
//                   Sign Out
//                 </Button>
//               </UserCard>
//             </Box>
//           </motion.div>
//         )}
//       </AnimatePresence>

//       <Box sx={{
//         flexGrow: 1,
//         marginLeft: { md: state.sidebarOpen ? '280px' : 0 },
//         transition: 'margin 0.3s ease',
//         width: { md: state.sidebarOpen ? 'calc(100% - 280px)' : '100%' }
//       }}>
//         <AppBar 
//           position="static" 
//           color="default" 
//           elevation={0}
//           sx={{
//             borderBottom: `1px solid ${alpha(theme.palette.divider, 0.1)}`,
//             backdropFilter: 'blur(20px)',
//             backgroundColor: alpha(theme.palette.background.paper, 0.9),
//           }}
//         >
//           <Toolbar sx={{ minHeight: 80 }}>
//             <IconButton 
//               onClick={toggleSidebar} 
//               sx={{ 
//                 mr: 2, 
//                 color: 'text.primary',
//                 bgcolor: alpha(theme.palette.primary.main, 0.08),
//                 '&:hover': {
//                   bgcolor: alpha(theme.palette.primary.main, 0.12)
//                 },
//                 borderRadius: 2
//               }}
//             >
//               <Menu />
//             </IconButton>
//             <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main' }}>
//               Weekly Meal Plan
//             </Typography>
//             <Button 
//               variant="contained" 
//               size="large"
//               startIcon={<RestaurantMenu />}
//               sx={{ 
//                 borderRadius: 8,
//                 px: 3,
//                 fontWeight: 600,
//                 boxShadow: theme.shadows[4]
//               }}
//               onClick={() => fetchMealPlan()}
//             >
//               Refresh Plan
//             </Button>
//           </Toolbar>
//         </AppBar>

//         <Container maxWidth="xl" sx={{ py: 4 }}>
//           <AnimatePresence>
//             {state.meals.map((day, index) => (
//               <motion.div
//                 key={day.day}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.3, delay: index * 0.1 }}
//                 layout
//               >
//                 <DayCard>
//                   <DayHeader 
//                     isExpanded={state.expandedDay === index}
//                     onClick={() => handleDayExpand(index)}
//                   >
//                     <Box>
//                       <Typography variant="h6" fontWeight={600}>
//                         {day.day}
//                       </Typography>
//                       <Typography variant="body2" color="text.secondary">
//                         {formatDate(day.date)}
//                       </Typography>
//                     </Box>
//                     <Box sx={{ display: 'flex', alignItems: 'center' }}>
//                       <Chip 
//                         label={`${Object.values(day.meals).reduce((sum, meal) => sum + meal.calories, 0)} kcal`}
//                         color="primary"
//                         variant="outlined"
//                         size="small"
//                         sx={{ mr: 2, fontWeight: 600 }}
//                       />
//                       <ExpandMore sx={{
//                         transform: state.expandedDay === index ? 'rotate(180deg)' : 'none',
//                         transition: 'transform 0.3s',
//                         color: 'primary.main'
//                       }} />
//                     </Box>
//                   </DayHeader>

//                   <Collapse in={state.expandedDay === index}>
//                     <CardContent sx={{ p: 3 }}>
//                       <Grid container spacing={3}>
//                         {Object.entries(day.meals).map(([mealType, meal]) => (
//                           <Grid item xs={12} md={4} key={mealType}>
//                             <MealCard>
//                               <Box sx={{ position: 'relative' }}>
//                                 <StyledBadge badgeContent={mealType === 'breakfast' ? 'AM' : mealType === 'lunch' ? 'NOON' : 'PM'}>
//                                   <StyledCardMedia
//                                     component="img"
//                                     height="180"
//                                     image={meal.img}
//                                     alt={meal.name}
//                                     sx={{ objectFit: 'cover' }}
//                                   />
//                                 </StyledBadge>
//                                 <Box sx={{ 
//                                   position: 'absolute', 
//                                   top: 16, 
//                                   left: 16,
//                                   zIndex: 2
//                                 }}>
//                                   <MealTypeChip 
//                                     label={mealType.charAt(0).toUpperCase() + mealType.slice(1)} 
//                                     mealtype={mealType}
//                                     size="medium"
//                                   />
//                                 </Box>
//                               </Box>
//                               <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
//                                 <Typography 
//                                   variant="h6" 
//                                   gutterBottom 
//                                   sx={{ 
//                                     fontWeight: 600,
//                                     fontSize: '1.1rem',
//                                     mb: 2,
//                                     minHeight: '2.8rem',
//                                     display: '-webkit-box',
//                                     WebkitLineClamp: 2,
//                                     WebkitBoxOrient: 'vertical',
//                                     overflow: 'hidden'
//                                   }}
//                                 >
//                                   {meal.name}
//                                 </Typography>
                                
//                                 <Box sx={{ mb: 2, flexGrow: 1 }}>
//                                   <MealInfoItem>
//                                     {getMealIcon('calories')}
//                                     <Typography variant="body2">
//                                       {meal.calories} calories
//                                     </Typography>
//                                   </MealInfoItem>
//                                   <MealInfoItem>
//                                     {getMealIcon('time')}
//                                     <Typography variant="body2">
//                                       {meal.time} minutes
//                                     </Typography>
//                                   </MealInfoItem>
//                                   <MealInfoItem>
//                                     {getMealIcon('region')}
//                                     <Typography variant="body2">
//                                       {meal.region}
//                                     </Typography>
//                                   </MealInfoItem>
//                                 </Box>
                                
//                                 <Button
//                                   fullWidth
//                                   variant="contained"
//                                   color="primary"
//                                   startIcon={<Edit />}
//                                   onClick={() => handleReplaceClick(index, mealType)}
//                                   sx={{ 
//                                     borderRadius: 2,
//                                     py: 1.2,
//                                     fontWeight: 600,
//                                     boxShadow: 3,
//                                     position: 'relative',
//                                     overflow: 'hidden',
//                                     '&::after': {
//                                       content: '""',
//                                       position: 'absolute',
//                                       top: 0,
//                                       left: 0,
//                                       width: '100%',
//                                       height: '100%',
//                                       background: 'linear-gradient(120deg, transparent, rgba(255,255,255,0.2), transparent)',
//                                       transform: 'translateX(-100%)',
//                                       transition: 'transform 0.4s ease',
//                                     },
//                                     '&:hover::after': {
//                                       transform: 'translateX(100%)'
//                                     }
//                                   }}
//                                 >
//                                   Replace Meal
//                                 </Button>
//                               </CardContent>
//                             </MealCard>
//                           </Grid>
//                         ))}
//                       </Grid>
//                     </CardContent>
//                   </Collapse>
//                 </DayCard>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </Container>
//       </Box>

//       <Dialog
//         open={state.replaceDialogOpen}
//         onClose={() => setState(prev => ({ ...prev, replaceDialogOpen: false }))}
//         fullWidth
//         maxWidth="lg"
//         PaperProps={{
//           sx: {
//             borderRadius: 3,
//             overflow: 'hidden'
//           }
//         }}
//       >
//         <DialogTitle sx={{ 
//           bgcolor: alpha(theme.palette.primary.main, 0.08),
//           py: 3,
//           px: 4,
//           display: 'flex',
//           alignItems: 'center',
//           justifyContent: 'space-between'
//         }}>
//           <Typography variant="h6" sx={{ fontWeight: 600 }}>Choose Replacement Meal</Typography>
//           <IconButton
//             onClick={() => setState(prev => ({ ...prev, replaceDialogOpen: false }))}
//             sx={{ color: 'text.secondary' }}
//           >
//             <ArrowBack />
//           </IconButton>
//         </DialogTitle>
//         <DialogContent dividers sx={{ p: 3 }}>
//           {state.loading ? (
//             <Box sx={{ 
//               display: 'flex', 
//               flexDirection: 'column',
//               alignItems: 'center', 
//               justifyContent: 'center', 
//               py: 8 
//             }}>
//               <CircularProgress size={60} thickness={4} color="primary" />
//               <Typography variant="subtitle1" sx={{ mt: 3, color: 'text.secondary' }}>
//                 Loading meal options...
//               </Typography>
//             </Box>
//           ) : state.error ? (
//             <Alert 
//               severity="error" 
//               variant="filled"
//               sx={{ mb: 3, borderRadius: 2 }}
//             >
//               {state.error}
//             </Alert>
//           ) : state.replacementOptions.length === 0 ? (
//             <Box sx={{ textAlign: 'center', py: 6 }}>
//               <RestaurantMenu sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
//               <Typography variant="h6">No replacement options available</Typography>
//               <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
//                 Try changing your diet preferences in settings
//               </Typography>
//             </Box>
//           ) : (
//             <Grid container spacing={3}>
//               {state.replacementOptions.slice(0, 12).map((recipe, idx) => (
//                 <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
//                   <motion.div
//                     initial={{ opacity: 0, y: 10 }}
//                     animate={{ opacity: 1, y: 0 }}
//                     transition={{ duration: 0.3, delay: idx * 0.05 }}
//                   >
//                     <MealCard>
//                       <CardMedia
//                         component="img"
//                         height="160"
//                         image={recipe.img_url || 'https://via.placeholder.com/300x200'}
//                         alt={recipe.Recipe_title}
//                         sx={{ 
//                           objectFit: 'cover',
//                           transition: 'transform 0.6s',
//                           '&:hover': {
//                             transform: 'scale(1.05)'
//                           }
//                         }}
//                       />
//                       <CardContent sx={{ flexGrow: 1 }}>
//                         <Typography variant="h6" sx={{ 
//                           fontWeight: 600,
//                           mb: 1.5,
//                           minHeight: '3rem',
//                           display: '-webkit-box',
//                           WebkitLineClamp: 2,
//                           WebkitBoxOrient: 'vertical',
//                           overflow: 'hidden',
//                           fontSize: '1rem'
//                         }}>
//                           {recipe.Recipe_title}
//                         </Typography>
                        
//                         <Box sx={{ mb: 2 }}>
//                           <MealInfoItem>
//                             {getMealIcon('calories')}
//                             <Typography variant="body2">
//                               {recipe.Calories || '0'} calories
//                             </Typography>
//                           </MealInfoItem>
//                           <MealInfoItem>
//                             {getMealIcon('time')}
//                             <Typography variant="body2">
//                               {parseInt(recipe.prep_time || 0) + parseInt(recipe.cook_time || 0)} mins
//                             </Typography>
//                           </MealInfoItem>
//                           {recipe.Region && (
//                             <MealInfoItem>
//                               {getMealIcon('region')}
//                               <Typography variant="body2">
//                                 {recipe.Region}
//                               </Typography>
//                             </MealInfoItem>
//                           )}
//                         </Box>
                        
//                         <Button
//                           fullWidth
//                           variant="contained"
//                           onClick={() => handleMealReplace(recipe)}
//                           sx={{ 
//                             borderRadius: 2,
//                             py: 1,
//                             fontWeight: 600,
//                             backgroundColor: 'secondary.main',
//                             '&:hover': {
//                               backgroundColor: 'secondary.dark',
//                             }
//                           }}
//                         >
//                           Select Meal
//                         </Button>
//                       </CardContent>
//                     </MealCard>
//                   </motion.div>
//                 </Grid>
//               ))}
//             </Grid>
//           )}
//         </DialogContent>
//       </Dialog>
//     </Box>
//   );
// };

// export default Dashboard;









import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Box, Grid, Card, CardContent, Typography, Button, Dialog, DialogTitle,
  DialogContent, DialogActions, DialogContentText, AppBar, Toolbar,
  IconButton, Avatar, Chip, CardMedia,
  Divider, Collapse, Badge, useMediaQuery, CircularProgress, Alert,
  Tabs, Tab, Paper, LinearProgress, Container, useTheme
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import {
  Today, MenuBook, ShoppingCart, Settings, Logout, RestaurantMenu,
  ExpandMore, Edit, Menu, LocalDining, AccessTime, Public, ArrowBack,
  Refresh, Warning
} from '@mui/icons-material';

// Enhanced styled components remain the same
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

const DayCard = styled(Card)(({ theme }) => ({
  borderRadius: 12,
  marginBottom: theme.spacing(3),
  overflow: 'hidden',
  border: `1px solid ${alpha(theme.palette.primary.main, 0.12)}`,
  boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
}));

const DayHeader = styled(Box)(({ theme, isExpanded }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 3),
  borderRadius: '12px 12px 0 0',
  backgroundColor: isExpanded ? alpha(theme.palette.primary.main, 0.08) : alpha(theme.palette.grey[100], 0.7),
  cursor: 'pointer',
  transition: 'background-color 0.3s ease',
  '&:hover': {
    backgroundColor: alpha(theme.palette.primary.main, 0.12)
  }
}));

const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
  height: 180,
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

const Dashboard = () => {
  const theme = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [state, setState] = useState({
    sidebarOpen: !isMobile,
    expandedDay: 0, // Start with first day expanded
    replaceDialogOpen: false,
    refreshDialogOpen: false, // New state for refresh confirmation dialog
    refreshing: false, // New state to track refresh operation
    meals: [],
    loading: true,
    error: null,
    selectedTab: 0,
    selectedMeal: null,
    replacementOptions: []
  });

  const transformMealData = (apiData) => {
    if (!apiData?.meal_plan) {
      console.error('Missing meal_plan in API response');
      return [];
    }

    try {
      return Object.entries(apiData.meal_plan).map(([dayKey, meals], index) => ({
        day: dayKey,
        date: new Date(Date.now() + index * 86400000).toISOString().split('T')[0],
        meals: {
          breakfast: {
            name: meals.Breakfast?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Breakfast?.Calories) || 0,
            time: parseInt(meals.Breakfast?.total_time) || 0,
            img: meals.Breakfast?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Breakfast?.Region || 'Unknown',
            recipeId: meals.Breakfast?.Recipe_id || ''
          },
          lunch: {
            name: meals.Lunch?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Lunch?.Calories) || 0,
            time: parseInt(meals.Lunch?.total_time) || 0,
            img: meals.Lunch?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Lunch?.Region || 'Unknown',
            recipeId: meals.Lunch?.Recipe_id || ''
          },
          dinner: {
            name: meals.Dinner?.Recipe_title || 'Meal not available',
            calories: parseFloat(meals.Dinner?.Calories) || 0,
            time: parseInt(meals.Dinner?.total_time) || 0,
            img: meals.Dinner?.img_url || 'https://via.placeholder.com/300x200',
            region: meals.Dinner?.Region || 'Unknown',
            recipeId: meals.Dinner?.Recipe_id || ''
          }
        }
      }));
    } catch (error) {
      console.error('Transformation error:', error);
      return [];
    }
  };

  const fetchMealPlan = async () => {
    try {
      console.log('Starting meal plan fetch...');
      setState(prev => ({ ...prev, loading: true, error: null }));

      // First check if we have an existing meal plan
      const mealPlanRes = await fetch('/api/mealplan', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      const mealPlanData = await mealPlanRes.json();
      console.log('API response for meal plan:', mealPlanData);

      // If we have meal data and it's an array with items, use it
      if (mealPlanRes.ok && Array.isArray(mealPlanData) && mealPlanData.length > 0) {
        console.log('Using existing meal plan:', mealPlanData);
        setState(prev => ({
          ...prev,
          meals: mealPlanData,
          loading: false
        }));
        return;
      }

      console.log('No existing meal plan, generating new one...');

      // Fetch user preferences
      const prefResponse = await fetch('/api/preferences', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      if (!prefResponse.ok) {
        throw new Error('Failed to fetch preferences: ' + await prefResponse.text());
      }

      const preferences = await prefResponse.json();
      console.log('User preferences:', preferences);

      // Make sure we have valid diet type
      const dietType = preferences.diet?.toLowerCase() || 'anything';
      const caloriesPerDay = preferences.nutritionGoals?.calories || 2000;

      console.log(`Requesting meal plan with diet: ${dietType}, calories: ${caloriesPerDay}`);

      // Call the external API
      const mealResponse = await fetch('/external-api/meal-plan', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          diet_type: dietType,
          calories_per_day: caloriesPerDay,
          days: 7
        })
      });

      if (!mealResponse.ok) {
        const errorText = await mealResponse.text();
        console.error('External API Error:', errorText);
        try {
          const errorData = JSON.parse(errorText);
          throw new Error(`Failed to generate meal plan: ${errorData.message || 'Unknown error'}`);
        } catch (e) {
          throw new Error(`Failed to generate meal plan: ${errorText || 'Unknown error'}`);
        }
      }

      const mealData = await mealResponse.json();
      console.log('External API Response:', mealData);

      if (!mealData.data) {
        throw new Error('Invalid response from meal plan API');
      }

      const transformed = transformMealData(mealData.data);
      console.log('Transformed meal data:', transformed);

      if (transformed.length === 0) {
        throw new Error('Failed to transform meal data');
      }

      // Save the meal plan to our backend
      const saveResponse = await fetch('/api/mealplan', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          dietType: dietType,
          meals: transformed
        })
      });

      if (!saveResponse.ok) {
        const errorText = await saveResponse.text();
        console.error('Save failed:', errorText);
        throw new Error('Failed to save meal plan');
      }

      console.log('Meal plan saved successfully');
      setState(prev => ({ ...prev, meals: transformed, loading: false }));
    } catch (err) {
      console.error('Error in fetchMealPlan:', err);
      setState(prev => ({
        ...prev,
        loading: false,
        error: err.message || 'An unknown error occurred'
      }));
    }
  };

  // New function to handle refresh confirmation dialog
  const handleRefreshPlanClick = () => {
    setState(prev => ({ ...prev, refreshDialogOpen: true }));
  };

  // New function to handle refresh plan confirmation
  const handleRefreshPlanConfirm = async () => {
    try {
      setState(prev => ({ 
        ...prev, 
        refreshDialogOpen: false, 
        refreshing: true,
        error: null 
      }));

      // Call the regenerate endpoint
      const response = await fetch('/api/mealplan/regenerate', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Refresh Error:', errorText);
        throw new Error(`Failed to refresh meal plan: ${errorText || 'Unknown error'}`);
      }

      const data = await response.json();
      console.log('Meal plan refreshed successfully:', data);

      setState(prev => ({ 
        ...prev, 
        meals: data.meals || [], 
        refreshing: false,
        expandedDay: 0 // Reset to show first day expanded
      }));

    } catch (err) {
      console.error('Error refreshing meal plan:', err);
      setState(prev => ({
        ...prev,
        refreshing: false,
        error: err.message || 'Failed to refresh meal plan'
      }));
    }
  };

  const handleReplaceClick = async (dayIndex, mealType) => {
    try {
      setState(prev => ({ ...prev, loading: true }));

      // Get user preferences
      const prefResponse = await fetch('/api/preferences', {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });

      if (!prefResponse.ok) {
        throw new Error('Failed to fetch preferences');
      }

      const preferences = await prefResponse.json();
      const diet = preferences.diet?.toLowerCase() || 'anything';

      console.log(`Fetching replacement options for diet: ${diet}`);

      // Make the API request with the correct URL format
      const response = await fetch(
        `/external-api/recipe-diet/recipe-diet?diet=${encodeURIComponent(diet)}&limit=500`,
        {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error Response:', errorText);
        throw new Error(`API returned ${response.status}: ${errorText}`);
      }

      const data = await response.json();
      console.log('Replacement options response:', data);

      if (!data || !data.data || !Array.isArray(data.data)) {
        throw new Error('Invalid response format from recipe API');
      }

      setState(prev => ({
        ...prev,
        selectedMeal: { dayIndex, mealType },
        replacementOptions: data.data,
        replaceDialogOpen: true,
        loading: false
      }));
    } catch (err) {
      console.error('Error in handleReplaceClick:', err);
      setState(prev => ({
        ...prev,
        error: `Failed to load replacement options: ${err.message}`,
        loading: false
      }));
    }
  };

  const handleMealReplace = async (recipe) => {
    try {
      const { dayIndex, mealType } = state.selectedMeal;
      
      // Log the recipe object to debug available fields
      console.log('Recipe selected for replacement:', recipe);
      
      let recipeId = recipe.Recipe_id || '';
      
      // If Recipe_id is not available, try to fetch it by title
      if (!recipeId && recipe.Recipe_title) {
        try {
          console.log(`Fetching recipe ID for ${recipe.Recipe_title}`);
          const encodedTitle = encodeURIComponent(recipe.Recipe_title);
          const response = await fetch(
            `/external-api//recipe-bytitle/recipeByTitle?title=${encodedTitle}`, 
            {
              headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
              }
            }
          );
          
          if (response.ok) {
            const data = await response.json();
            console.log('Recipe by title response:', data);
            
            // Extract recipe ID from response if available
            if (data && data.data && data.data.length > 0) {
              recipeId = data.data[0].Recipe_id || '';
              console.log(`Found recipe ID: ${recipeId}`);
            }
          } else {
            console.error('Failed to fetch recipe by title');
          }
        } catch (error) {
          console.error('Error fetching recipe by title:', error);
        }
      }
      
      const newMeal = {
        name: recipe.Recipe_title,
        calories: parseFloat(recipe.Calories),
        time: parseInt(recipe.prep_time) + parseInt(recipe.cook_time),
        img: recipe.img_url,
        region: recipe.Region,
        recipeId: recipeId
      };
  
      await fetch(`/api/mealplan/${dayIndex}/${mealType}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(newMeal)
      });
  
      const updatedMeals = state.meals.map((day, idx) =>
        idx === dayIndex ? {
          ...day,
          meals: { ...day.meals, [mealType]: newMeal }
        } : day
      );
  
      setState(prev => ({
        ...prev,
        meals: updatedMeals,
        replaceDialogOpen: false,
        selectedMeal: null
      }));
    } catch (err) {
      console.error('Error replacing meal:', err);
      setState(prev => ({ ...prev, error: 'Failed to update meal' }));
    }
  };

  useEffect(() => { fetchMealPlan(); }, []);

  const handleDayExpand = (index) => {
    setState(prev => ({
      ...prev,
      expandedDay: prev.expandedDay === index ? null : index
    }));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  
  const handleTabChange = (event, newValue) => {
    setState(prev => ({ ...prev, selectedTab: newValue }));
  };

  const toggleSidebar = () => {
    setState(prev => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
  };

  // Format the day properly
  const formatDate = (dateString) => {
    const options = { weekday: 'long', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  // Get appropriate icon for meal property
  const getMealIcon = (type) => {
    switch(type) {
      case 'calories': return <LocalDining fontSize="small" />;
      case 'time': return <AccessTime fontSize="small" />;
      case 'region': return <Public fontSize="small" />;
      default: return null;
    }
  };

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
          Preparing your meal plan...
        </Typography>
        <Box sx={{ width: '300px', mt: 3 }}>
          <LinearProgress color="secondary" />
        </Box>
      </Box>
    );
  }

  if (state.error) {
    return (
      <Box sx={{ 
        p: 4,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh'
      }}>
        <Alert 
          severity="error" 
          variant="filled"
          sx={{ 
            mb: 3, 
            width: '100%', 
            maxWidth: 500,
            borderRadius: 2
          }}
        >
          {state.error}
        </Alert>
        <Button 
          variant="contained" 
          onClick={() => window.location.reload()}
          startIcon={<RestaurantMenu />}
          size="large"
          sx={{ borderRadius: 2 }}
        >
          Try Again
        </Button>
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
                value={location.pathname}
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
            <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.main' }}>
              Weekly Meal Plan
            </Typography>
            
            <Button 
              variant="contained" 
              size="large"
              startIcon={<Refresh />}
              disabled={state.refreshing}
              sx={{ 
                borderRadius: 8,
                px: 3,
                fontWeight: 600,
                boxShadow: theme.shadows[4]
              }}
              onClick={handleRefreshPlanClick}
            >
              {state.refreshing ? 'Refreshing...' : 'Refresh Plan'}
            </Button>
          </Toolbar>
        </AppBar>

        <Container maxWidth="xl" sx={{ py: 4 }}>
          {state.refreshing && (
            <Box sx={{ width: '100%', mb: 3 }}>
              <Alert severity="info" sx={{ mb: 2, borderRadius: 2 }}>
                Refreshing your meal plan based on your preferences...
              </Alert>
              <LinearProgress color="secondary" />
            </Box>
          )}
          
          <AnimatePresence>
            {state.meals.map((day, index) => (
              <motion.div
                key={day.day}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                layout
              >
                <DayCard>
                  <DayHeader 
                    isExpanded={state.expandedDay === index}
                    onClick={() => handleDayExpand(index)}
                  >
                    <Box>
                      <Typography variant="h6" fontWeight={600}>
                        {day.day}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(day.date)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Chip 
                        label={`${Object.values(day.meals).reduce((sum, meal) => sum + meal.calories, 0)} kcal`}
                        color="primary"
                        variant="outlined"
                        size="small"
                        sx={{ mr: 2, fontWeight: 600 }}
                      />
                      <ExpandMore sx={{
                        transform: state.expandedDay === index ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.3s',
                        color: 'primary.main'
                      }} />
                    </Box>
                  </DayHeader>

                  <Collapse in={state.expandedDay === index}>
                    <CardContent sx={{ p: 3 }}>
                      <Grid container spacing={3}>
                        {Object.entries(day.meals).map(([mealType, meal]) => (
                          <Grid item xs={12} md={4} key={mealType}>
                            <MealCard>
                              <Box sx={{ position: 'relative' }}>
                                <StyledBadge badgeContent={mealType === 'breakfast' ? 'AM' : mealType === 'lunch' ? 'NOON' : 'PM'}>
                                  <StyledCardMedia
                                    component="img"
                                    height="180"
                                    image={meal.img}
                                    alt={meal.name}
                                    sx={{ objectFit: 'cover' }}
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
                              <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                                <Typography 
                                  variant="h6" 
                                  gutterBottom 
                                  sx={{ 
                                    fontWeight: 600,
                                    fontSize: '1.1rem',
                                    mb: 2,
                                    minHeight: '2.8rem',
                                    display: '-webkit-box',
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: 'vertical',
                                    overflow: 'hidden'
                                  }}
                                >
                                 {meal.name}
                                </Typography>
                                
                                <Box sx={{ mb: 2, flexGrow: 1 }}>
                                  <MealInfoItem>
                                    {getMealIcon('calories')}
                                    <Typography variant="body2">
                                      {meal.calories} calories
                                    </Typography>
                                  </MealInfoItem>
                                  <MealInfoItem>
                                    {getMealIcon('time')}
                                    <Typography variant="body2">
                                      {meal.time} minutes
                                    </Typography>
                                  </MealInfoItem>
                                  <MealInfoItem>
                                    {getMealIcon('region')}
                                    <Typography variant="body2">
                                      {meal.region}
                                    </Typography>
                                  </MealInfoItem>
                                </Box>
                                
                                <Button
                                  fullWidth
                                  variant="contained"
                                  color="primary"
                                  startIcon={<Edit />}
                                  onClick={() => handleReplaceClick(index, mealType)}
                                  sx={{ 
                                    borderRadius: 2,
                                    py: 1.2,
                                    fontWeight: 600,
                                    boxShadow: 3,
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
                                  Replace Meal
                                </Button>
                              </CardContent>
                            </MealCard>
                          </Grid>
                        ))}
                      </Grid>
                    </CardContent>
                  </Collapse>
                </DayCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </Container>
      </Box>

      <Dialog
        open={state.replaceDialogOpen}
        onClose={() => setState(prev => ({ ...prev, replaceDialogOpen: false }))}
        fullWidth
        maxWidth="lg"
        PaperProps={{
          sx: {
            borderRadius: 3,
            overflow: 'hidden'
          }
        }}
      >
        <DialogTitle sx={{ 
          bgcolor: alpha(theme.palette.primary.main, 0.08),
          py: 3,
          px: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Choose Replacement Meal</Typography>
          <IconButton
            onClick={() => setState(prev => ({ ...prev, replaceDialogOpen: false }))}
            sx={{ color: 'text.secondary' }}
          >
            <ArrowBack />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ p: 3 }}>
          {state.loading ? (
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center', 
              py: 8 
            }}>
              <CircularProgress size={60} thickness={4} color="primary" />
              <Typography variant="subtitle1" sx={{ mt: 3, color: 'text.secondary' }}>
                Loading meal options...
              </Typography>
            </Box>
          ) : state.error ? (
            <Alert 
              severity="error" 
              variant="filled"
              sx={{ mb: 3, borderRadius: 2 }}
            >
              {state.error}
            </Alert>
          ) : state.replacementOptions.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6 }}>
              <RestaurantMenu sx={{ fontSize: 60, color: 'text.disabled', mb: 2 }} />
              <Typography variant="h6">No replacement options available</Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Try changing your diet preferences in settings
              </Typography>
            </Box>
          ) : (
            <Grid container spacing={3}>
              {state.replacementOptions.slice(0, 12).map((recipe, idx) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={idx}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <MealCard>
                      <CardMedia
                        component="img"
                        height="160"
                        image={recipe.img_url || 'https://via.placeholder.com/300x200'}
                        alt={recipe.Recipe_title}
                        sx={{ 
                          objectFit: 'cover',
                          transition: 'transform 0.6s',
                          '&:hover': {
                            transform: 'scale(1.05)'
                          }
                        }}
                      />
                      <CardContent sx={{ flexGrow: 1 }}>
                        <Typography variant="h6" sx={{ 
                          fontWeight: 600,
                          mb: 1.5,
                          minHeight: '3rem',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          fontSize: '1rem'
                        }}>
                          {recipe.Recipe_title}
                        </Typography>
                        
                        <Box sx={{ mb: 2 }}>
                          <MealInfoItem>
                            {getMealIcon('calories')}
                            <Typography variant="body2">
                              {recipe.Calories || '0'} calories
                            </Typography>
                          </MealInfoItem>
                          <MealInfoItem>
                            {getMealIcon('time')}
                            <Typography variant="body2">
                              {parseInt(recipe.prep_time || 0) + parseInt(recipe.cook_time || 0)} mins
                            </Typography>
                          </MealInfoItem>
                          {recipe.Region && (
                            <MealInfoItem>
                              {getMealIcon('region')}
                              <Typography variant="body2">
                                {recipe.Region}
                              </Typography>
                            </MealInfoItem>
                          )}
                        </Box>
                        
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() => handleMealReplace(recipe)}
                          sx={{ 
                            borderRadius: 2,
                            py: 1,
                            fontWeight: 600,
                            backgroundColor: 'secondary.main',
                            '&:hover': {
                              backgroundColor: 'secondary.dark',
                            }
                          }}
                        >
                          Select Meal
                        </Button>
                      </CardContent>
                    </MealCard>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Dashboard;




