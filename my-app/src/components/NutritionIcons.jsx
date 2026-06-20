import React from "react";
import { SvgIcon } from "@mui/material";
import {
  LocalFireDepartment as CaloriesIcon,
  Grain as CarbsIcon,
  OilBarrel as FatsIcon,
  FitnessCenter as ProteinsIcon
} from "@mui/icons-material";

export default function NutritionIcons({ nutrient, useSvgIcon = false }) {
  const icons = {
    calories: <CaloriesIcon />,
    carbs: <CarbsIcon />,
    fats: <FatsIcon />,
    proteins: <ProteinsIcon />
  };

  if (useSvgIcon) {
    return <SvgIcon color="primary">{icons[nutrient] || <CaloriesIcon />}</SvgIcon>;
  }

  return icons[nutrient] || <CaloriesIcon />;
}
