export const calculateBMI = (weight: number, height: number) => {
  const h = height / 100
  return +(weight / (h * h)).toFixed(1)
}

export const getBodyType = (bmi: number) => {
  if (bmi < 18.5) return "Ectomorph"
  if (bmi < 25) return "Mesomorph"
  return "Endomorph"
}

export const getWorkoutPlan = (goal: string) => {
  if (goal === "lose") return "Cardio + Strength (5 days/week)"
  if (goal === "gain") return "Strength Training (5–6 days/week)"
  return "Mixed Training (3–4 days/week)"
}

export const getDietPlan = (
  bmi: number,
  goal: string,
  diet: string
) => {
  if (goal === "lose") {
    return {
      calories: "1600–1800 kcal",
      meals: [
        "Breakfast: Oats / Poha + Fruits",
        "Lunch: Rice + Dal + Veg",
        "Snack: Fruits / Nuts",
        "Dinner: Salad + Paneer / Dal"
      ]
    }
  }

  if (goal === "gain") {
    return {
      calories: "2500–2800 kcal",
      meals: [
        "Breakfast: Eggs / Paneer + Toast",
        "Lunch: Rice + Veg + Protein",
        "Snack: Peanut butter banana shake",
        "Dinner: Roti + Sabzi + Protein"
      ]
    }
  }

  return {
    calories: "2000–2200 kcal",
    meals: [
      "Balanced Breakfast",
      "Balanced Lunch",
      "Healthy Snack",
      "Light Dinner"
    ]
  }
}