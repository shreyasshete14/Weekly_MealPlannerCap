// import { Box } from "@mui/material";
// import HeaderUserPreference from "../components/HeaderUserPreference";
// import DietSelector from "./DietSelector";
// import FoodExclusions from "./FoodExclusions";
// import Hotline from "./Hotline";
// import GoalSelector from "./GoalSelector";
// import TellYourself from "./TellYourself";
// import NutritionTarget from "./NutritionTarget";
// import { Routes, Route } from "react-router-dom"; // ✅ Correct import

// const UserPreferencePage = () => {
//   return (
//     <Box
//       sx={{
//         display: "flex",
//         flexDirection: "column",
//         minHeight: "100vh",
//         width: "100vw",
//         overflowX: "hidden",
//         background: "linear-gradient(135deg, #f5f5f5 0%, #e0e0e0 100%)",
//         paddingTop: "100px", // Adjusted for fixed header height
//       }}
//     >
//       <HeaderUserPreference />
//       <Routes>
//         <Route index element={<DietSelector />} /> {/* ✅ Default Route */}
//         <Route path="DietSelector" element={<DietSelector />} />
//         <Route path="FoodExclusions" element={<FoodExclusions />} />
//         <Route path="Hotline" element={<Hotline />} />
//         <Route path="GoalSelector" element={<GoalSelector />} />
//         <Route path="TellYourself" element={<TellYourself />} />
//         <Route path="NutritionTarget" element={<NutritionTarget />} />
//       </Routes>
//     </Box>
//   );
// };

// export default UserPreferencePage;


// import { useState, useEffect, useCallback } from 'react'; // Added useCallback
// import { Box, Button, Typography, Stepper, Step, StepLabel } from '@mui/material';
// import HeaderUserPreference from '../components/HeaderUserPreference';
// import DietSelector from './DietSelector';
// import FoodExclusions from './FoodExclusions';
// import GoalSelector from './GoalSelector';
// import TellYourself from './TellYourself';
// import NutritionTarget from './NutritionTarget';
// import Hotline from './Hotline';
// import WelcomePage from './WelcomePage';
// import { useAuth } from '../contexts/AuthContext';

// const steps = [
//   'Diet Preferences',
//   'Food Restrictions',
//   'Health Metrics',
//   'Activity Level',
//   'Goal Setting',
//   'Nutrition Goals',
//   'Welcome'
// ];
// const DIET_OPTIONS = [
//   'Anything', 
//   'Keto', 
//   'Mediterranean', 
//   'Paleo', 
//   'Vegan', 
//   'Vegetarian'
// ];
// const UserPreferencePage = () => {
//   const { user } = useAuth();
//   const [activeStep, setActiveStep] = useState(0);
//   const [formData, setFormData] = useState({
//     diet: null,
//     restrictions: [],
//     metrics: {
//       gender: '',
//       weight: '',
//       height: '',
//       age: '',
//       activity: '',
//       bmi: null,
//       bmr: null
//     },
//     goals: {
//       goal: [],
//       action: []
//     },
//     nutritionGoals: {},
//     unitPreferences: {
//       unitSystem: '',
//       energyUnit: ''
//     }
//   });

//   // In UserPreferencePage.jsx
// const loadPreferences = useCallback(async () => {
//   try {
//     const token = localStorage.getItem('token');
//     const response = await fetch('http://localhost:5000/api/preferences', {
//       headers: {
//         Authorization: `Bearer ${localStorage.getItem('token')}`
//       }
//     });

    

//     if (response.status === 404) {
//       setFormData(initialFormState);
//       return;
//     }

//     if (!response.ok) throw new Error('Failed to fetch preferences');
    
//     const data = await response.json();
//     setFormData(data);
//   }catch (error) {
//     console.error('Load error:', error);
//     setFormData(initialFormState); // Initialize with empty state
//   }
// }, []);// Add any missing dependencies here

// useEffect(() => {
//   if (user) {
//     loadPreferences();
//   }
// }, [user, loadPreferences]);


//   const submitPreferences = useCallback(async () => {
//     try {
//       // Add proper payload definition
//       const payload = {
//         preferences: {
//           diet: formData.diet,
//           restrictions: formData.restrictions || [],
//           metrics: {
//             gender: formData.metrics.gender,
//             weight: Number(formData.metrics.weight),
//             height: Number(formData.metrics.height),
//             age: Number(formData.metrics.age),
//             activity: formData.metrics.activity
//           },
//           goals: {
//             goal: formData.goals.goal || [],
//             action: formData.goals.action || []
//           },
//           nutritionGoals: {
//             calories: Number(formData.nutritionGoals.calories || 0),
//             protein: Number(formData.nutritionGoals.protein || 0),
//             carbs: Number(formData.nutritionGoals.carbs || 0),
//             fat: Number(formData.nutritionGoals.fat || 0)
//           },
//           unitPreferences: {
//             unitSystem: formData.unitPreferences.unitSystem,
//             energyUnit: formData.unitPreferences.energyUnit
//           }
//         }
//       };
//       if (!payload.preferences.diet) {
//         throw new Error('Please select a diet preference first');
//       }
  
//       const activityLevels = ['sedentary', 'light', 'moderate', 'active', 'athlete'];
//     if (!activityLevels.includes(formData.metrics.activity)) {
//       throw new Error('Please select a valid activity level');
//     }

//     const validUnitSystems = ['US_Standard', 'Metric'];
// if (!validUnitSystems.includes(formData.unitPreferences.unitSystem)) {
//   throw new Error('Please select a valid unit system');
// }
// const validEnergyUnits = ['Calories', 'Kilojoules'];
// if (!validEnergyUnits.includes(formData.unitPreferences.energyUnit)) {
//   throw new Error('Invalid energy unit selection');
// }
//       console.log('Saving preferences:', payload);

//       const response = await fetch("http://localhost:5000/api/preferences", {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${localStorage.getItem('token')}`
//         },
//         body: JSON.stringify(payload),
//       });

      
  
//       if (!response.ok) {
//         console.error('Validation errors:', responseData.details);
//         throw new Error(responseData.message || 'Failed to save preferences');
//       }

//       const responseData = await response.json();
  
//       return responseData;
//     }  catch (error) {
//       console.error('Validation Error Details:', {
//         errorMessage: error.message,
//         activityLevel: formData.metrics.activity,
//         unitSystem: formData.unitPreferences.unitSystem,
//         energyUnit: formData.unitPreferences.energyUnit,
//         expected: {
//           activity: ['sedentary', 'light', 'moderate', 'active', 'athlete'],
//           unitSystem: ['US_Standard', 'Metric'],
//           energyUnit: ['Calories', 'Kilojoules']
//         }
//       });
    
//       let userMessage = 'Invalid form data. Please check: ';
//       if (error.message.includes('energyUnit')) {
//         userMessage += 'Energy Unit selection';
//       } else if (error.message.includes('unitSystem')) {
//         userMessage += 'Measurement System selection';
//       } else if (error.message.includes('activity')) {
//         userMessage += 'Activity Level selection';
//       }
    
//       throw new Error(userMessage);
//     }
//   }, [formData]);

//   const [errorMessage, setErrorMessage] = useState('');

//   const handleBack = useCallback(() => {
//     setActiveStep(prev => Math.max(prev - 1, 0));
//   }, []);

//   const updateFormData = useCallback((stepData) => {
//     setFormData(prev => {
//       // Add deep comparison check
//       if (JSON.stringify(prev) === JSON.stringify({ ...prev, ...stepData })) {
//         return prev;
//       }
//       return {
//         ...prev,
//         ...stepData,
//         goals: { ...prev.goals, ...(stepData.goals || {}) }
//       };
//     });
//   }, []);

  
 

  
//   const getStepContent = (step) => {
//     switch (step) {
//       case 0:
//         return <DietSelector data={formData.diet} onUpdate={updateFormData} />;
//       case 1:
//         return <FoodExclusions data={formData.restrictions} onUpdate={updateFormData} />;
//       case 2:
//         return <TellYourself data={formData.metrics} onUpdate={(data) => updateFormData({ metrics: data })} />;
//       case 3:
//         return <GoalSelector
//           data={{
//             metrics: formData.metrics,
//             goal: formData.goals?.goal || [],
//             action: formData.goals?.action || []
//           }}
//           onUpdate={(data) => updateFormData({ goals: data })}
//         />;
//       // In the getStepContent function of UserPreferencePage
//       case 4:
//         return <NutritionTarget
//           data={formData.nutritionGoals}
//           metrics={formData.metrics}
//           goals={formData.goals}
//           onUpdate={(data) => updateFormData({ nutritionGoals: data })}
//         />;
//       case 5:
//         return <Hotline
//           data={formData.unitPreferences}
//           onUpdate={(data) => updateFormData({ unitPreferences: data })}
//         />;
//         case 6:
//           return <WelcomePage />;
    
//       default:
//         return <div>Unknown step</div>;

//     }
//   };

//   const isStepValid = () => {
//     switch (activeStep) {
//       case 0:   return !!formData.diet && DIET_OPTIONS.includes(formData.diet);
//       case 1:  return Array.isArray(formData.restrictions);
//       case 2: return (
//         !!formData.metrics?.gender &&
//         !!formData.metrics?.weight &&
//         !!formData.metrics?.height &&
//         !!formData.metrics?.age &&
//         !!formData.metrics?.activity
//       );
//       case 3: return (
//         formData.goals?.goal?.length > 0 &&
//         formData.goals?.action?.length > 0
//       );
//       case 4: return (
//         formData.nutritionGoals?.calories > 0 &&
//         formData.nutritionGoals?.protein > 0 &&
//         formData.nutritionGoals?.carbs > 0 &&
//         formData.nutritionGoals?.fat > 0
//       );
//       case 5: return (
//         !!formData.unitPreferences?.unitSystem &&
//         !!formData.unitPreferences?.energyUnit
//       );
//       default: return true;
//     }
//   };


//   const handleNext = useCallback(async () => {
//     if (!isStepValid()) {
//       setErrorMessage(`Please complete step ${activeStep + 1} requirements`);
//       return;
//     }
  
//     try {
//       setErrorMessage('');
      
//       if (activeStep === steps.length - 2) {
//         await submitPreferences();
//       }
      
//       setActiveStep(prev => Math.min(prev + 1, steps.length - 1));
//     } catch (error) {
//       console.error('Step error:', error);
//       setErrorMessage(error.message || 'Saving failed. Please check your inputs.');
//     }
//   }, [activeStep, submitPreferences, isStepValid]);
    

//   return (
//     <Box sx={{
//       display: 'flex',
//       flexDirection: 'column',
//       minHeight: '100vh',
//       backgroundColor: '#f5f5f5',
//       paddingTop: '80px'
//     }}>
//       <HeaderUserPreference
//         onBack={handleBack}
//         showBack={activeStep > 0}
//       />
//        <Box sx={{ maxWidth: 1200, margin: '0 auto', width: '100%', p: 3 }}>
//       {/* Add error message here */}
//       {errorMessage && (
//         <Typography color="error" sx={{ mb: 2, textAlign: 'center' }}>
//           {errorMessage}
//         </Typography>
//       )}

     
//         <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
//           {steps.map((label) => (
//             <Step key={label}>
//               <StepLabel>{label}</StepLabel>
//             </Step>
//           ))}
//         </Stepper>

//         <Box sx={{
//           backgroundColor: 'white',
//           borderRadius: 4,
//           boxShadow: 3,
//           p: 4,
//           minHeight: '400px'
//         }}>
//           {getStepContent(activeStep)}
//         </Box>

//         <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
//           <Button
//             variant="outlined"
//             onClick={handleBack}
//             disabled={activeStep === 0}
//             sx={{ visibility: activeStep > 0 ? 'visible' : 'hidden' }}
//           >
//             Back
//           </Button>

//           <Button
//             variant="contained"
//             onClick={handleNext}
//             disabled={!isStepValid()}
//             sx={{ ml: 'auto' }}
//           >
//             {activeStep === steps.length - 2 ? 'Generate Meal Plan' :
//               activeStep === steps.length - 1 ? 'Loading...' :
//                 'Continue'}
//           </Button>
//         </Box>
//       </Box>
//     </Box>
//   );
// };

// export default UserPreferencePage;





import { useState, useEffect, useCallback } from 'react';
import { Box, Button, Typography, Stepper, Step, StepLabel } from '@mui/material';
import HeaderUserPreference from '../components/HeaderUserPreference';
import DietSelector from './DietSelector';
import FoodExclusions from './FoodExclusions';
import GoalSelector from './GoalSelector';
import TellYourself from './TellYourself';
import NutritionTarget from './NutritionTarget';
import Hotline from './Hotline';
import WelcomePage from './WelcomePage';
import { useAuth } from '../contexts/AuthContext';

const steps = [
  'Diet Preferences',
  'Food Restrictions',
  'Health Metrics',
  'Activity Level',
  'Goal Setting',
  'Nutrition Goals',
  'Welcome'
];

// Updated diet options to match API
const DIET_OPTIONS = [
  'Anything', 
  'vegan', 
  'pescetarian', 
  'ovo_vegetarian', 
  'lacto_vegetarian', 
  'ovo_lacto_vegetarian'
];

const UserPreferencePage = () => {
  const { user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({
    diet: null,
    restrictions: [],
    metrics: {
      gender: '',
      weight: '',
      height: '',
      age: '',
      activity: '',
      bmi: null,
      bmr: null
    },
    goals: {
      goal: [],
      action: []
    },
    nutritionGoals: {},
    unitPreferences: {
      unitSystem: '',
      energyUnit: ''
    }
  });

  const initialFormState = {
    diet: null,
    restrictions: [],
    metrics: {
      gender: '',
      weight: '',
      height: '',
      age: '',
      activity: '',
      bmi: null,
      bmr: null
    },
    goals: {
      goal: [],
      action: []
    },
    nutritionGoals: {},
    unitPreferences: {
      unitSystem: '',
      energyUnit: ''
    }
  };

  const loadPreferences = useCallback(async () => {
    try {
      const response = await fetch('/api/preferences', {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.status === 404) {
        setFormData(initialFormState);
        return;
      }

      if (!response.ok) throw new Error('Failed to fetch preferences');
      
      const data = await response.json();
      setFormData(data);
    } catch (error) {
      console.error('Load error:', error);
      setFormData(initialFormState);
    }
  }, []);

  useEffect(() => {
    if (user) {
      loadPreferences();
    }
  }, [user, loadPreferences]);

  const submitPreferences = useCallback(async () => {
    try {
      const payload = {
        preferences: {
          diet: formData.diet,
          restrictions: formData.restrictions || [],
          metrics: {
            gender: formData.metrics.gender,
            weight: Number(formData.metrics.weight),
            height: Number(formData.metrics.height),
            age: Number(formData.metrics.age),
            activity: formData.metrics.activity
          },
          goals: {
            goal: formData.goals.goal || [],
            action: formData.goals.action || []
          },
          nutritionGoals: {
            calories: Number(formData.nutritionGoals.calories || 0),
            protein: Number(formData.nutritionGoals.protein || 0),
            carbs: Number(formData.nutritionGoals.carbs || 0),
            fat: Number(formData.nutritionGoals.fat || 0)
          },
          unitPreferences: {
            unitSystem: formData.unitPreferences.unitSystem,
            energyUnit: formData.unitPreferences.energyUnit
          }
        }
      };
      
      if (!payload.preferences.diet) {
        throw new Error('Please select a diet preference first');
      }
  
      const activityLevels = ['sedentary', 'light', 'moderate', 'active', 'athlete'];
      if (!activityLevels.includes(formData.metrics.activity)) {
        throw new Error('Please select a valid activity level');
      }

      const validUnitSystems = ['US_Standard', 'Metric'];
      if (!validUnitSystems.includes(formData.unitPreferences.unitSystem)) {
        throw new Error('Please select a valid unit system');
      }
      
      const validEnergyUnits = ['Calories', 'Kilojoules'];
      if (!validEnergyUnits.includes(formData.unitPreferences.energyUnit)) {
        throw new Error('Invalid energy unit selection');
      }
      
      console.log('Saving preferences:', payload);

      const response = await fetch("/api/preferences", {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const responseData = await response.json();
        console.error('Validation errors:', responseData.details);
        throw new Error(responseData.message || 'Failed to save preferences');
      }

      const responseData = await response.json();
      return responseData;
    } catch (error) {
      console.error('Validation Error Details:', {
        errorMessage: error.message,
        activityLevel: formData.metrics.activity,
        unitSystem: formData.unitPreferences.unitSystem,
        energyUnit: formData.unitPreferences.energyUnit,
        expected: {
          activity: ['sedentary', 'light', 'moderate', 'active', 'athlete'],
          unitSystem: ['US_Standard', 'Metric'],
          energyUnit: ['Calories', 'Kilojoules']
        }
      });
    
      let userMessage = 'Invalid form data. Please check: ';
      if (error.message.includes('energyUnit')) {
        userMessage += 'Energy Unit selection';
      } else if (error.message.includes('unitSystem')) {
        userMessage += 'Measurement System selection';
      } else if (error.message.includes('activity')) {
        userMessage += 'Activity Level selection';
      }
    
      throw new Error(userMessage);
    }
  }, [formData]);

  const [errorMessage, setErrorMessage] = useState('');

  const handleBack = useCallback(() => {
    setActiveStep(prev => Math.max(prev - 1, 0));
  }, []);

  const updateFormData = useCallback((stepData) => {
    setFormData(prev => {
      if (JSON.stringify(prev) === JSON.stringify({ ...prev, ...stepData })) {
        return prev;
      }
      return {
        ...prev,
        ...stepData,
        goals: { ...prev.goals, ...(stepData.goals || {}) }
      };
    });
  }, []);

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <DietSelector data={formData.diet} onUpdate={updateFormData} />;
        case 1:
          return <FoodExclusions 
                   data={formData.restrictions} 
                   onUpdate={updateFormData}
                   currentDiet={formData.diet}
                 />;
      case 2:
        return <TellYourself data={formData.metrics} onUpdate={(data) => updateFormData({ metrics: data })} />;
      case 3:
        return <GoalSelector
          data={{
            metrics: formData.metrics,
            goal: formData.goals?.goal || [],
            action: formData.goals?.action || []
          }}
          onUpdate={(data) => updateFormData({ goals: data })}
        />;
      case 4:
        return <NutritionTarget
          data={formData.nutritionGoals}
          metrics={formData.metrics}
          goals={formData.goals}
          onUpdate={(data) => updateFormData({ nutritionGoals: data })}
        />;
      case 5:
        return <Hotline
          data={formData.unitPreferences}
          onUpdate={(data) => updateFormData({ unitPreferences: data })}
        />;
      case 6:
        return <WelcomePage />;
      default:
        return <div>Unknown step</div>;
    }
  };

  const isStepValid = () => {
    switch (activeStep) {
      case 0:   
        return !!formData.diet && DIET_OPTIONS.includes(formData.diet);
      case 1:  
        return Array.isArray(formData.restrictions);
      case 2: 
        return (
          !!formData.metrics?.gender &&
          !!formData.metrics?.weight &&
          !!formData.metrics?.height &&
          !!formData.metrics?.age &&
          !!formData.metrics?.activity
        );
      case 3: 
        return (
          formData.goals?.goal?.length > 0 &&
          formData.goals?.action?.length > 0
        );
      case 4: 
        return (
          formData.nutritionGoals?.calories > 0 &&
          formData.nutritionGoals?.protein > 0 &&
          formData.nutritionGoals?.carbs > 0 &&
          formData.nutritionGoals?.fat > 0
        );
      case 5: 
        return (
          !!formData.unitPreferences?.unitSystem &&
          !!formData.unitPreferences?.energyUnit
        );
      default: 
        return true;
    }
  };

  const handleNext = useCallback(async () => {
    if (!isStepValid()) {
      setErrorMessage(`Please complete step ${activeStep + 1} requirements`);
      return;
    }
  
    try {
      setErrorMessage('');
      
      if (activeStep === steps.length - 2) {
        await submitPreferences();
      }
      
      setActiveStep(prev => Math.min(prev + 1, steps.length - 1));
    } catch (error) {
      console.error('Step error:', error);
      setErrorMessage(error.message || 'Saving failed. Please check your inputs.');
    }
  }, [activeStep, submitPreferences, isStepValid]);

  return (
    <Box sx={{
      display: 'flex',    flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: '#f5f5f5',
      paddingTop: '80px'
    }}>
      <HeaderUserPreference
        onBack={handleBack}
        showBack={activeStep > 0}
      />
      <Box sx={{ maxWidth: 1200, margin: '0 auto', width: '100%', p: 3 }}>
        {errorMessage && (
          <Typography color="error" sx={{ mb: 2, textAlign: 'center' }}>
            {errorMessage}
          </Typography>
        )}

        <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
          {steps.map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>

        <Box sx={{
          backgroundColor: 'white',
          borderRadius: 4,
          boxShadow: 3,
          p: 4,
          minHeight: '400px'
        }}>
          {getStepContent(activeStep)}
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
          <Button
            variant="outlined"
            onClick={handleBack}
            disabled={activeStep === 0}
            sx={{ visibility: activeStep > 0 ? 'visible' : 'hidden' }}
          >
            Back
          </Button>

          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!isStepValid()}
            sx={{ ml: 'auto' }}
          >
            {activeStep === steps.length - 2 ? 'Generate Meal Plan' :
              activeStep === steps.length - 1 ? 'Loading...' :
                'Continue'}
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default UserPreferencePage;

