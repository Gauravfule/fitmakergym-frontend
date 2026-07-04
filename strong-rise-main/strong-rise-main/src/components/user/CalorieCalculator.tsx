import { useState } from "react"
import ToolLayout from "../../components/Tools/ToolLayout"

export default function CalorieCalculator() {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [age, setAge] = useState("")
  const [calories, setCalories] = useState<number | null>(null)

  const calculateCalories = () => {
    const bmr = 10 * +weight + 6.25 * +height - 5 * +age + 5
    setCalories(Math.round(bmr * 1.55))
  }

  return (
    <ToolLayout
      title="Calorie Calculator"
      subtitle="Estimate how many calories your body needs daily."
    >
      <div className="grid md:grid-cols-3 gap-6">
        <Input label="Weight (kg)" value={weight} setValue={setWeight} />
        <Input label="Height (cm)" value={height} setValue={setHeight} />
        <Input label="Age" value={age} setValue={setAge} />
      </div>

      <button
        onClick={calculateCalories}
        className="mt-8 bg-primary text-black px-8 py-3 rounded-full font-semibold"
      >
        Calculate
      </button>

      {calories && (
        <p className="mt-6 text-xl text-primary">
          Daily Calories Needed: <strong>{calories} kcal</strong>
        </p>
      )}
    </ToolLayout>
  )
}

function Input({ label, value, setValue }: any) {
  return (
    <div>
      <label className="text-sm text-gray-400">{label}</label>
      <input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="w-full mt-2 bg-black border border-white/20 rounded-xl px-4 py-3"
      />
    </div>
  )
}