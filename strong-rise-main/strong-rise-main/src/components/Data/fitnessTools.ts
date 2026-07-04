import bmiIcon from "../../assets/icons/bmi.svg";
import caloriesIcon from "../../assets/icons/calories.svg";
import goalIcon from "../../assets/icons/goal.svg";
import macroIcon from "../../assets/icons/calories-calculator.svg";

export interface FitnessTool {
  id: number;
  title: string;
  icon: string;
  path: string;
}

export const fitnessTools: FitnessTool[] = [
  {
    id: 1,
    title: "Calorie Calculator",
    icon: caloriesIcon,
    path: "/user/calorie",
  },
  {
    id: 2,
    title: "BMI Calculator",
    icon: bmiIcon,
    path: "/user/bmi",
  },
  {
    id: 3,
    title: "Macronutrient Calculator",
    icon: macroIcon,
    path: "/user/macros",
  },
  {
    id: 4,
    title: "Goal Setting Tool",
    icon: goalIcon,
    path: "/user/goals",
  },
];