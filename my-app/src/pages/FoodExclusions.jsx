// import React, { useState, useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, Button, Checkbox, FormControlLabel, AppBar, Toolbar, Avatar, TextField } from '@mui/material';
// import { useNavigate } from 'react-router-dom';
// import gsap from 'gsap';
// import ProgressIndicator from '../components/ProcessIndicator';

// const commonExclusions = [
//   "Gluten",
//   "Peanuts",
//   "Eggs",
//   "Fish",
//   "Tree Nuts",
//   "Dairy",
//   "Soy",
//   "Shellfish"
// ];

// const FoodExclusions = () => {
//   const [selectedExclusions, setSelectedExclusions] = useState([]);
//   const [otherExclusions, setOtherExclusions] = useState('');
//   const navigate = useNavigate();
//   const containerRef = useRef(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".app-bar", { opacity: 0, y: -50, duration: 1 });
//       gsap.from(".content-container", { opacity: 0, y: 50, duration: 1, delay: 0.3 });
//       gsap.from(".exclusion-card", { opacity: 0, y: 30, stagger: 0.2, duration: 1, delay: 0.5 });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleToggleExclusion = (exclusion) => {
//     setSelectedExclusions((prev) =>
//       prev.includes(exclusion)
//         ? prev.filter((item) => item !== exclusion)
//         : [...prev, exclusion]
//     );
//   };

//   const handleContinue = () => {
//     navigate("/UserPreference/Hotline", { replace: true });
//   };

//   return (
//   <>
      

//       <Box className="content-container" sx={{ 
//         flexGrow: 1,
//         width: '100%',
//         padding: 4,
//         px: { xs: 2, sm: 4 },
//         display: 'flex',
//         flexDirection: 'column',
//         alignItems: 'center',
//       }}>
//         <ProgressIndicator currentStep={2} />
//         <Typography variant="h4" gutterBottom sx={{ 
//           fontWeight: 'bold', 
//           color: '#333',
//           textAlign: 'center',
//           width: '100%',
//           mb: 4,
//           fontSize: { xs: '2rem', sm: '2.5rem' },
//         }}>
//           Are there foods you avoid?
//         </Typography>

//         <Grid container spacing={4} sx={{ 
//           width: '100%',
//           maxWidth: '1200px',
//           margin: '0 auto',
//         }}>
//           {commonExclusions.map((exclusion, index) => (
//             <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex', justifyContent: 'center' }}>
//               <Card 
//                 className="exclusion-card"
//                 sx={{ 
//                   width: '100%',
//                   maxWidth: '300px',
//                   height: '100%',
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
//                   <FormControlLabel
//                     control={
//                       <Checkbox
//                         checked={selectedExclusions.includes(exclusion)}
//                         onChange={() => handleToggleExclusion(exclusion)}
//                         sx={{ 
//                           color: '#333', 
//                           '&.Mui-checked': { color: '#333' },
//                         }}
//                       />
//                     }
//                     label={exclusion}
//                     sx={{ 
//                       color: '#333',
//                       width: '100%',
//                     }}
//                   />
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>

//         <Box sx={{ 
//           mt: 6,
//           width: '100%',
//           maxWidth: '800px',
//           mx: 'auto',
//         }}>
//           <TextField
//             fullWidth
//             variant="outlined"
//             placeholder="Enter other exclusions"
//             value={otherExclusions}
//             onChange={(e) => setOtherExclusions(e.target.value)}
//             sx={{
//               backgroundColor: 'white',
//               borderRadius: '12px',
//               '& .MuiOutlinedInput-root': {
//                 '& fieldset': { borderColor: '#e0e0e0' },
//                 '&:hover fieldset': { borderColor: '#333' },
//                 '&.Mui-focused fieldset': { borderColor: '#333' },
//               },
//             }}
//           />
//         </Box>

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
//       </>
//   );
// };

// export default FoodExclusions;

// import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
// import { Box, Typography, Card, CardContent, Grid, FormControlLabel, Checkbox, TextField } from '@mui/material';
// import gsap from 'gsap';

// const commonExclusions = [
//   "Gluten",
//   "Peanuts",
//   "Eggs",
//   "Fish",
//   "Tree Nuts",
//   "Dairy",
//   "Soy",
//   "Shellfish",
//   "Meat",
//   "Poultry",
//   "Seafood",
//   "Honey"
// ];
// const DIET_RESTRICTIONS = {
//   Anything: [
//     "Gluten", "Peanuts", "Eggs", "Fish", "Tree Nuts", 
//     "Dairy", "Soy", "Shellfish", "Meat", "Poultry", "Seafood", "Honey"
//   ],
//   Vegan: ['Meat', 'Poultry', 'Fish', 'Seafood', 'Dairy', 'Eggs', 'Honey'],
//   Pescetarian: ['Meat', 'Poultry'],
//   Ovo_Vegetarian: ['Meat', 'Poultry', 'Fish', 'Seafood', 'Dairy'],
//   Lacto_Vegetarian: ['Meat', 'Poultry', 'Fish', 'Seafood', 'Eggs'],
//   Ovo_Lacto_Vegetarian: ['Meat', 'Poultry', 'Fish', 'Seafood']
// };

// const FoodExclusions = ({ data = [], onUpdate , currentDiet}) => {
//   const containerRef = useRef(null);
//   const [selectedCommon, setSelectedCommon] = useState([]);
//   const [otherExclusions, setOtherExclusions] = useState('');

//   // Initialize from parent data
//   useEffect(() => {
//     const common = data.filter(item => DIET_RESTRICTIONS[currentDiet]?.includes(item));
//     const others = data.filter(item => !DIET_RESTRICTIONS[currentDiet]?.includes(item)).join(', ');
//     setSelectedExclusions(common);
//     setOtherExclusions(others);
//   }, [data, currentDiet]);


  
  

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from(".exclusion-card", { 
//         opacity: 0, 
//         y: 30, 
//         stagger: 0.1,
//         duration: 0.6,
//         ease: "power3.out",
//         delay: 0.3
//       });
//     }, containerRef);

//     return () => ctx.revert();
//   }, []);

//   const handleToggle = (exclusion) => {
//     const newSelected = selectedExclusions.includes(exclusion)
//       ? selectedExclusions.filter(item => item !== exclusion)
//       : [...selectedExclusions, exclusion];
      
//     setSelectedExclusions(newSelected);
//     updateParent([...newSelected, ...getOtherExclusionsArray()]);
//   };

//   const handleCommonToggle = (exclusion) => {
//     const newSelected = selectedCommon.includes(exclusion)
//       ? selectedCommon.filter(item => item !== exclusion)
//       : [...selectedCommon, exclusion];
      
//     setSelectedCommon(newSelected);
//     updateParent([...newSelected, ...getOtherExclusionsArray()]);
//   };

//   const handleOtherChange = (e) => {
//     const value = e.target.value;
//     setOtherExclusions(value);
//     updateParent([...selectedExclusions, ...getOtherExclusionsArray(value)]);
//   };

//   const getOtherExclusionsArray = (value = otherExclusions) => {
//     return value.split(',')
//       .map(s => s.trim())
//       .filter(s => s && !commonExclusions.includes(s));
//   };

//   const updateParent = (restrictions) => {
//     onUpdate({ restrictions });
//   };
//   const currentRestrictions = DIET_RESTRICTIONS[currentDiet] || [];
//   return (
//     <Box ref={containerRef} sx={{ 
//       display: 'flex', 
//       flexDirection: 'column', 
//       flexGrow: 1,
//       width: '100%',
//       padding: 4,
//       px: { xs: 2, sm: 4 },
//     }}>
//       <Typography variant="h4" gutterBottom sx={{ 
//         fontWeight: 'bold', 
//         color: '#333',
//         textAlign: 'center',
//         width: '100%',
//         mb: 4,
//         fontSize: { xs: '2rem', sm: '2.5rem' },
//       }}>
//        Are there any specific foods you prefer to avoid?
//       </Typography>

//       <Grid container spacing={4} sx={{ 
//         width: '100%',
//         maxWidth: '1200px',
//         margin: '0 auto',
//       }}>
//         {commonExclusions.map((exclusion, index) => (
//           <Grid item xs={12} sm={6} md={4} key={index}>
//             <Card className="exclusion-card" sx={{ 
//               width: '100%',
//               height: '100%',
//               borderRadius: '16px',
//               backgroundColor: 'white',
//               boxShadow: 2,
           
//               '&:hover': { 
//                 transform: 'translateY(-5px)',
//                 boxShadow: 4,
//               },
//             }}>
//               <CardContent sx={{ p: 2 }}>
//                 <FormControlLabel
//                   control={
//                     <Checkbox
//                       checked={selectedCommon.includes(exclusion)}
//                       onChange={() => handleCommonToggle(exclusion)}
//                       color="primary"
//                     />
//                   }
//                   label={exclusion}
//                   sx={{ width: '100%', color: 'text.primary' }}
//                 />
//               </CardContent>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       <Box sx={{ 
//         mt: 6,
//         width: '100%',
//         maxWidth: '800px',
//         mx: 'auto',
//         px: 2
//       }}>
//         <TextField
//           fullWidth
//           variant="outlined"
//           label="Other Food Exclusions"
//           placeholder="Enter comma-separated items (e.g., Garlic, Mustard)"
//           value={otherExclusions}
//           onChange={handleOtherChange}
//           sx={{
//             '& .MuiOutlinedInput-root': {
//               borderRadius: '12px',
//               backgroundColor: 'background.paper'
//             }
//           }}
//         />
//       </Box>
//     </Box>
//   );
// };

// export default FoodExclusions;

import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { 
  Box, Typography, Card, CardContent, Grid, 
  FormControlLabel, Checkbox, TextField, Chip, Stack,Button
} from '@mui/material';
import gsap from 'gsap';

const DIET_RESTRICTIONS = {
  anything: [
    "Gluten", "Peanuts", "Eggs", "Fish", "Tree Nuts", 
    "Dairy", "Soy", "Shellfish", "Meat", "Poultry", "Seafood", "Honey"
  ],
  vegan: [
    "Soy", "Gluten", "Nuts", "Seitan", "Tempeh",
    "Legumes", "Wheat", "Corn", "Nightshades"
  ],
  pescetarian: [
    "Shellfish", "Mollusks", "Crustaceans", "Fish", 
    "Seaweed", "Algae", "Sushi"
  ],
  ovo_vegetarian: [
    "Eggs", "Dairy", "Cheese", "Yogurt", "Paneer"
  ],
  lacto_vegetarian: [
    "Milk", "Cheese", "Yogurt", "Butter", "Cream"
  ],
  ovo_lacto_vegetarian: [
    "Eggs", "Milk", "Cheese", "Yogurt", "Butter"
  ]
};

const FoodExclusions = ({ data = [], onUpdate, currentDiet }) => {
  const containerRef = useRef(null);
  const [selectedExclusions, setSelectedExclusions] = useState([]);
  const [customExclusions, setCustomExclusions] = useState([]);
  const [newExclusion, setNewExclusion] = useState('');

  // Initialize from parent data
  useEffect(() => {
    const dietRestrictions = DIET_RESTRICTIONS[currentDiet] || [];
    const savedDietExclusions = data.filter(item => dietRestrictions.includes(item));
    const savedCustomExclusions = data.filter(item => !dietRestrictions.includes(item));
    
    setSelectedExclusions(savedDietExclusions);
    setCustomExclusions(savedCustomExclusions);
  }, [data, currentDiet]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".exclusion-card", { 
        opacity: 0, 
        y: 30, 
        stagger: 0.1,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.3
      });
    }, containerRef);

    return () => ctx.revert();
  }, [currentDiet]);

  const handleDietExclusionToggle = (exclusion) => {
    const newSelected = selectedExclusions.includes(exclusion)
      ? selectedExclusions.filter(item => item !== exclusion)
      : [...selectedExclusions, exclusion];
    
    setSelectedExclusions(newSelected);
    updateParent([...newSelected, ...customExclusions]);
  };

  const handleAddCustomExclusion = () => {
    if (newExclusion.trim() && !customExclusions.includes(newExclusion.trim())) {
      const newCustom = [...customExclusions, newExclusion.trim()];
      setCustomExclusions(newCustom);
      updateParent([...selectedExclusions, ...newCustom]);
      setNewExclusion('');
    }
  };

  const handleRemoveCustomExclusion = (exclusionToRemove) => {
    const newCustom = customExclusions.filter(item => item !== exclusionToRemove);
    setCustomExclusions(newCustom);
    updateParent([...selectedExclusions, ...newCustom]);
  };

  const updateParent = (restrictions) => {
    onUpdate({ restrictions });
  };

  const currentRestrictions = DIET_RESTRICTIONS[currentDiet] || [];

  return (
    <Box ref={containerRef} sx={{ 
      display: 'flex', 
      flexDirection: 'column', 
      flexGrow: 1,
      width: '100%',
      padding: 4,
      px: { xs: 2, sm: 4 },
    }}>
      <Typography variant="h4" gutterBottom sx={{ 
        fontWeight: 'bold', 
        color: '#333',
        textAlign: 'center',
        width: '100%',
        mb: 4,
        fontSize: { xs: '2rem', sm: '2.5rem' },
      }}>
        Are there any specific foods you prefer to avoid?
      </Typography>

      <Grid container spacing={4} sx={{ 
        width: '100%',
        maxWidth: '1200px',
        margin: '0 auto',
      }}>
        {currentRestrictions.map((exclusion, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card className="exclusion-card" sx={{ 
              width: '100%',
              height: '100%',
              borderRadius: '16px',
              backgroundColor: 'white',
              boxShadow: 2,
              '&:hover': { 
                transform: 'translateY(-5px)',
                boxShadow: 4,
              },
            }}>
              <CardContent sx={{ p: 2 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={selectedExclusions.includes(exclusion)}
                      onChange={() => handleDietExclusionToggle(exclusion)}
                      color="primary"
                    />
                  }
                  label={exclusion}
                  sx={{ width: '100%', color: 'text.primary' }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ 
        mt: 6,
        width: '100%',
        maxWidth: '800px',
        mx: 'auto',
        px: 2
      }}>
        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
          Additional Food Restrictions
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <TextField
            fullWidth
            variant="outlined"
            label="Add custom food restriction"
            value={newExclusion}
            onChange={(e) => setNewExclusion(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCustomExclusion()}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: '12px',
                backgroundColor: 'background.paper'
              }
            }}
          />
          <Button 
            variant="contained" 
            onClick={handleAddCustomExclusion}
            sx={{ borderRadius: '12px' }}
          >
            Add
          </Button>
        </Box>

        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 1 }}>
          {customExclusions.map((exclusion, index) => (
            <Chip
              key={index}
              label={exclusion}
              onDelete={() => handleRemoveCustomExclusion(exclusion)}
              sx={{ 
                borderRadius: '8px',
                backgroundColor: 'secondary.light',
                '& .MuiChip-deleteIcon': { color: 'text.primary' }
              }}
            />
          ))}
        </Stack>
      </Box>
    </Box>
  );
};

export default FoodExclusions;