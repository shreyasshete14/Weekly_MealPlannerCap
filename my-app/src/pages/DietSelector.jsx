// import React, { useState, useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, Button, AppBar, Toolbar, Avatar } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';
// import HeaderUserPreference from '../components/HeaderUserPreference';

// const diets = [
//   {
//     name: "Anything",
//     description: "Excludes Nothing",
//     image: "https://via.placeholder.com/150",
//   },
//   {
//     name: "Keto",
//     description: "Excludes Legumes, Starchy Vegetables, High-carb Grains",
//     image: "https://media.istockphoto.c,om/id/2196692061/photo/street-in-japan-at-night.jpg?s=1024x1024&w=is&k=20&c=SRhDcHXuT3YJiCsU_RmCjHYP6ETCAUQzX8jzMquLHjw=",
//   },
//   {
//     name: "Mediterranean",
//     description: "Excludes Red Meat, Fruit Juice, Starchy Vegetables",
//     image: "https://via.placeholder.com/150",
//   },
//   {
//     name: "Paleo",
//     description: "Excludes Dairy, Grains, Legumes, Soy, Starchy Vegetables",
//     image: "https://via.placeholder.com/150",
//   },
//   {
//     name: "Vegan",
//     description: "Excludes Red Meat, Poultry, Fish, Shellfish, Dairy, Eggs, Mayo, Honey",
//     image: "https://images.unsplash.com/pkhoto-1723655212278-c90139e117a4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
//   },
//   {
//     name: "Vegetarian",
//     description: "Excludes Red Meat, Poultry, Fish, Shellfish",
//     image: "https://via.placeholder.com/150",
//   },
// ];

// const DietSelector = () => {
//   const [selectedDiet, setSelectedDiet] = useState(null);
//   const navigate = useNavigate();
//   const containerRef = useRef(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".app-bar", { opacity: 0, y: -50, duration: 1 });
//       gsap.from(".content-container", { opacity: 0, y: 50, duration: 1, delay: 0.3 });
//       gsap.from(".diet-card", { opacity: 0, y: 30, stagger: 0.2, duration: 1, delay: 0.5 });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleSelectDiet = (diet) => {
//     setSelectedDiet(diet);
//   };

//   const handleContinue = () => {
//     if (selectedDiet)  navigate("/UserPreference/FoodExclusions", { replace: true });
//   };

//   return (
//     <Box ref={containerRef} sx={{ 
//       display: 'flex', 
//       flexDirection: 'column', 
//       minHeight: '100vh', 
//       width: '100vw',
//       overflowX: 'hidden',
//       background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
//       paddingTop: "100px", // Adjusted for fixed header height,
//     }}>
//       <HeaderUserPreference/>
    
//       <Box className="content-container" sx={{ 
//         flexGrow: 1,
//         width: '100%',
//         padding: 4,
//         px: { xs: 2, sm: 4 },
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//       }}>
//         <ProgressIndicator currentStep={1} />
//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           color: '#333',
//           textAlign: 'center',
//           width: '100%',
//           mb: 4,
//           fontSize: { xs: '2rem', sm: '2.5rem' },
//         }}>
//           What do you like to eat?
//         </Typography>

//         <Grid container spacing={4} sx={{ 
//           width: '100%',
//           maxWidth: '1200px',
//           margin: '0 auto',
//         }}>
//           {diets.map((diet, index) => (
//             <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
//               <Card 
//                 className="diet-card"
//                 onClick={() => handleSelectDiet(diet)}
//                 sx={{ 
//                   width: '100%',
//                   maxWidth: '300px',
//                   height: '100%',
//                   cursor: 'pointer', 
//                   border: selectedDiet?.name === diet.name ? '2px solid #333' : '1px solid #e0e0e0',
//                   borderRadius: '16px',
//                   backgroundColor: 'white',
//                   boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//                   transition: 'transform 0.3s, box-shadow 0.3s',
//                   '&:hover': { 
//                     transform: 'translateY(-10px)',
//                     boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//                   },
//                 }}
//               >
//                 <CardContent sx={{ p: 3 }}>
//                   <img 
//                     src={diet.image} 
//                     alt={diet.name} 
//                     style={{ 
//                       width: '100%', 
//                       height: '150px', 
//                       objectFit: 'cover', 
//                       borderRadius: '8px' 
//                     }} 
//                   />
//                   <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mt: 2 }}>
//                     {diet.name}
//                   </Typography>
//                   <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
//                     {diet.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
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
//             disabled={!selectedDiet}
//             sx={{
//               backgroundColor: '#333',
//               color: 'white',
//               fontWeight: 'bold',
//               padding: '12px 24px',
//               borderRadius: '12px',
//               fontSize: '1rem',
//               '&:hover': { backgroundColor: '#555' },
//               '&:disabled': { backgroundColor: '#e0e0e0' }
//             }}
//           >
//             Continue
//           </Button>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default DietSelector;



// import React, { useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, useMediaQuery } from '@mui/material';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';
// import HeaderUserPreference from '../components/HeaderUserPreference';
// const diets = [
//   {
//     name: "Anything",
//     description: "Excludes Nothing",
//     image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
//   },
//   {
//     name: "Keto",
//     description: "Excludes Legumes, Starchy Vegetables, High-carb Grains",
//     image: "https://images.unsplash.com/photo-1547573854-74d2a71d0826?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
//   },
//   {
//     name: "Mediterranean",
//     description: "Excludes Red Meat, Fruit Juice, Starchy Vegetables",
//     image: "https://images.unsplash.com/photo-1605522561233-768f3f7febde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2072&q=80",
//   },
//   {
//     name: "Paleo",
//     description: "Excludes Dairy, Grains, Legumes, Soy, Starchy Vegetables",
//     image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
//   },
//   {
//     name: "Vegan",
//     description: "Excludes Meat, Poultry, Fish, Shellfish, Dairy, Eggs, Mayo, Honey",
//     image: "https://images.unsplash.com/photo-1525059337994-6f2a1311b4d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
//   },
//   {
//     name: "Vegetarian",
//     description: "Excludes Meat, Poultry, Fish, Shellfish",
//     image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
//   },
// ];

// const DietSelector = ({ data, onUpdate }) => {
//   const containerRef = useRef(null);
//   const isMobile = useMediaQuery('(max-width:600px)');

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       // Use valid selectors that exist in your component
//       gsap.from(".diet-header", { 
//         opacity: 0, 
//         y: -50, 
//         duration: 1 
//       });
//       gsap.from(".diet-grid", { 
//         opacity: 0, 
//         y: 50, 
//         duration: 1, 
//         delay: 0.3 
//       });
//       gsap.from(".diet-card", {
//         opacity: 0,
//         y: 30,
//         stagger: 0.2,
//         duration: 1,
//         delay: 0.5
//       });
//     }, containerRef);
  
//     return () => ctx.revert();
//   }, []);

//   const DIET_OPTIONS = [
//     'Anything', 'Keto', 'Mediterranean', 'Paleo', 'Vegan', 'Vegetarian'
//   ];
  
//   const handleSelectDiet = (dietName) => {  // ← Should receive string, not object
//     if (!DIET_OPTIONS.includes(dietName)) {
//       console.error('Invalid diet selection:', dietName);
//       return;
//     }
//     onUpdate({ diet: dietName });
//   };

//   const isSelected = (dietName) => data === dietName;

//   return (
//     <Box ref={containerRef} sx={{ 
//       display: 'flex', 
//       flexDirection: 'column', 
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
//     }}>
//       <Box className="content-container" sx={{ 
//         flexGrow: 1,
//         width: '100%',
//         padding: 4,
//         px: { xs: 2, sm: 4 },
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//       }}>
        
//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           color: '#333',
//           textAlign: 'center',
//           width: '100%',
//           mb: 4,
//           fontSize: { xs: '2rem', sm: '2.5rem' },
//         }}>
//           What do you like to eat?
//         </Typography>

//         <Grid container spacing={4} sx={{ 
//           width: '100%',
//           maxWidth: '1200px',
//           margin: '0 auto',
//         }}>
//           {diets.map((diet, index) => (
//             <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
//               <Card 
//                 className="diet-card"
//                 onClick={() => handleSelectDiet(diet.name)}
//                 sx={{ 
//                   width: '100%',
//                   maxWidth: '300px',
//                   height: '100%',
//                   cursor: 'pointer', 
//                   border:isSelected(diet.name) ? '2px solid #333' : '1px solid #e0e0e0',
//                   borderRadius: '16px',
//                   backgroundColor: 'white',
//                   boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
//                   transition: 'transform 0.3s, box-shadow 0.3s',
//                   '&:hover': { 
//                     transform: 'translateY(-10px)',
//                     boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
//                   },
//                 }}
//               >
//                 <CardContent sx={{ p: 3 }}>
//                   <img 
//                     src={diet.image} 
//                     alt={diet.name} 
//                     style={{ 
//                       width: '100%', 
//                       height: '150px', 
//                       objectFit: 'cover', 
//                       borderRadius: '8px' 
//                     }} 
//                   />
//                   <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mt: 2 }}>
//                     {diet.name}
//                   </Typography>
//                   <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
//                     {diet.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Box>
//   );
// };

// export default DietSelector;


import React, { useLayoutEffect, useRef } from 'react';
import { Box, Typography, Card, CardContent, Grid, useMediaQuery } from '@mui/material';
import gsap from 'gsap';

// Updated diet options to match API response fields
const diets = [
  {
    name: "anything",
    description: "No Specific Diet Restrictions",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "vegan",
    description: "No animal products including meat, dairy, eggs, or honey",
    image: "https://images.unsplash.com/photo-1525059337994-6f2a1311b4d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "pescetarian",
    description: "Plant-based diet with fish and seafood, no meat or poultry",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
  },
  {
    name: "ovo_vegetarian",
    description: "Plant-based diet with eggs, no meat, seafood, or dairy",
    image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    name: "lacto_vegetarian",
    description: "Plant-based diet with dairy, no meat, seafood, or eggs",
    image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2074&q=80",
  },
  {
    name: "ovo_lacto_vegetarian",
    description: "Plant-based diet with eggs and dairy, no meat or seafood",
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80",
  },
];

const DietSelector = ({ data, onUpdate }) => {
  const containerRef = useRef(null);
  const isMobile = useMediaQuery('(max-width:600px)');

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".diet-header", { 
        opacity: 0, 
        y: -50, 
        duration: 1 
      });
      gsap.from(".diet-grid", { 
        opacity: 0, 
        y: 50, 
        duration: 1, 
        delay: 0.3 
      });
      gsap.from(".diet-card", {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 1,
        delay: 0.5
      });
    }, containerRef);
  
    return () => ctx.revert();
  }, []);

  // Updated diet options array to match API-compatible options
  const DIET_OPTIONS = [
    'Anything', 'vegan', 'pescetarian', 'ovo_vegetarian', 'lacto_vegetarian', 'ovo_lacto_vegetarian'
  ];
  
  const handleSelectDiet = (dietName) => {
    if (!DIET_OPTIONS.includes(dietName)) {
      console.error('Invalid diet selection:', dietName);
      return;
    }
    onUpdate({ diet: dietName });
  };

  const isSelected = (dietName) => data === dietName;

  return (
    <Box ref={containerRef} sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)',
    }}>
      <Box className="content-container" sx={{ 
        flexGrow: 1,
        width: '100%',
        padding: 4,
        px: { xs: 2, sm: 4 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}>
        
        <Typography variant="h4" gutterBottom className="diet-header" sx={{ 
          fontWeight: 'bold', 
          color: '#333',
          textAlign: 'center',
          width: '100%',
          mb: 4,
          fontSize: { xs: '2rem', sm: '2.5rem' },
        }}>
          What do you like to eat?
        </Typography>

        <Grid container spacing={4} className="diet-grid" sx={{ 
          width: '100%',
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          {diets.map((diet, index) => (
            <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Card 
                className="diet-card"
                onClick={() => handleSelectDiet(diet.name)}
                sx={{ 
                  width: '100%',
                  maxWidth: '300px',
                  height: '100%',
                  cursor: 'pointer', 
                  border: isSelected(diet.name) ? '2px solid #333' : '1px solid #e0e0e0',
                  borderRadius: '16px',
                  backgroundColor: 'white',
                  boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                  transition: 'transform 0.3s, box-shadow 0.3s',
                  '&:hover': { 
                    transform: 'translateY(-10px)',
                    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
                  },
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <img 
                    src={diet.image} 
                    alt={diet.name} 
                    style={{ 
                      width: '100%', 
                      height: '150px', 
                      objectFit: 'cover', 
                      borderRadius: '8px' 
                    }} 
                  />
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#333', mt: 2 }}>
                    {diet.name.replace(/_/g, ' ')}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
                    {diet.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

export default DietSelector;