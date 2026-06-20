// src/contexts/MealPlanContext.js
import React, { createContext, useState } from 'react';

export const MealPlanContext = createContext();

export const MealPlanProvider = ({ children }) => {
  const [preferences, setPreferences] = useState({});
  const [mealPlan, setMealPlan] = useState(null);

  return (
    <MealPlanContext.Provider value={{ preferences, setPreferences, mealPlan, setMealPlan }}>
      {children}
    </MealPlanContext.Provider>
  );
};
