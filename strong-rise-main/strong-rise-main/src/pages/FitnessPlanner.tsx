import { useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  ArrowLeft,
  Ruler,
  Weight,
  Target,
  Utensils,
  Dumbbell,
  Apple
} from "lucide-react"

import {
  calculateBMI,
  getBodyType,
  getWorkoutPlan,
  getDietPlan
} from "../components/Data/fitnessLogic"

export default function FitnessPlanner() {
  const navigate = useNavigate()

  const [height, setHeight] = useState<number>(170)
  const [weight, setWeight] = useState<number>(70)
  const [goal, setGoal] = useState<string>("maintain")
  const [diet, setDiet] = useState<string>("veg")
  const [submitted, setSubmitted] = useState(false)

  const bmi = calculateBMI(weight, height)
  const bodyType = getBodyType(bmi)
  const workout = getWorkoutPlan(goal)
  const dietPlan = getDietPlan(bmi, goal, diet)

  const handleSubmit = () => {
    setSubmitted(true)
  }

  return (
    <section className="min-h-screen bg-black text-white pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 mb-6 text-sm text-zinc-400 hover:text-red-500 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        {/* HEADER */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold">
            Fitness <span className="text-red-500">Planner</span>
          </h1>
          <p className="text-zinc-400 mt-2">
            Get your personalized workout & diet plan
          </p>
        </div>

        {/* FORM */}
        <div className="bg-zinc-900 rounded-2xl p-8 border border-red-500/20 shadow-lg">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Target className="text-red-500" />
            Enter Your Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* HEIGHT */}
            <div>
              <label className="text-sm text-zinc-400 block mb-1">
                Height (cm)
              </label>
              <div className="relative">
                <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(+e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black rounded-lg border border-zinc-700 focus:border-red-500 outline-none"
                />
              </div>
            </div>

            {/* WEIGHT */}
            <div>
              <label className="text-sm text-zinc-400 block mb-1">
                Weight (kg)
              </label>
              <div className="relative">
                <Weight className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(+e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black rounded-lg border border-zinc-700 focus:border-red-500 outline-none"
                />
              </div>
            </div>

            {/* GOAL */}
            <div>
              <label className="text-sm text-zinc-400 block mb-1">
                Fitness Goal
              </label>
              <div className="relative">
                <Dumbbell className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black rounded-lg border border-zinc-700 focus:border-red-500 outline-none"
                >
                  <option value="lose">Lose Weight</option>
                  <option value="maintain">Maintain Fitness</option>
                  <option value="gain">Gain Muscle</option>
                </select>
              </div>
            </div>

            {/* DIET */}
            <div>
              <label className="text-sm text-zinc-400 block mb-1">
                Diet Preference
              </label>
              <div className="relative">
                <Utensils className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                <select
                  value={diet}
                  onChange={(e) => setDiet(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-black rounded-lg border border-zinc-700 focus:border-red-500 outline-none"
                >
                  <option value="veg">Vegetarian</option>
                  <option value="nonveg">Non-Vegetarian</option>
                </select>
              </div>
            </div>

          </div>

          {/* SUBMIT */}
          <button
            onClick={handleSubmit}
            className="mt-8 w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-xl font-semibold text-white text-lg"
          >
            Generate My Fitness Plan
          </button>
        </div>

        {/* RESULTS */}
        {submitted && (
          <>
            <div className="mt-14 grid md:grid-cols-2 gap-8">

              {/* BODY ANALYSIS */}
              <div className="bg-zinc-900 rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-lg font-semibold mb-4">
                  Body Analysis
                </h3>
                <p>
                  BMI: <span className="text-red-400 font-semibold">{bmi}</span>
                </p>
                <p>Body Type: {bodyType}</p>
                <p className="text-green-400 mt-3 font-medium">
                  {workout}
                </p>
              </div>

              {/* DIET PLAN */}
              <div className="bg-zinc-900 rounded-2xl p-6 border border-red-500/20">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Apple className="text-red-500" />
                  Diet Plan
                </h3>
                <p className="text-red-400 font-semibold mb-3">
                  {dietPlan.calories}
                </p>
                <ul className="space-y-2 text-sm text-zinc-300">
                  {dietPlan.meals.map((meal, i) => (
                    <li key={i}>• {meal}</li>
                  ))}
                </ul>
              </div>

            </div>

            {/* DISCLAIMER */}
            <p className="text-xs text-center text-zinc-500 mt-10">
              ⚠ This plan is for general fitness guidance only.
              Consult a professional trainer or doctor.
            </p>
          </>
        )}

      </div>
    </section>
  )
}