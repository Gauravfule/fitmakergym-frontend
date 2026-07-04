import { useState } from "react"
import ToolLayout from "../../components/Tools/ToolLayout"

export default function MacroCalculator() {
  const [calories, setCalories] = useState("")
  const [result, setResult] = useState<any>(null)

  const calculateMacros = () => {
    setResult({
      protein: Math.round(+calories * 0.3 / 4),
      carbs: Math.round(+calories * 0.4 / 4),
      fats: Math.round(+calories * 0.3 / 9),
    })
  }

  return (
    <ToolLayout
      title="Macronutrient Calculator"
      subtitle="Calculate your daily protein, carbs, and fats."
    >
      <Input label="Daily Calories" value={calories} setValue={setCalories} />

      <button
        onClick={calculateMacros}
        className="mt-8 bg-primary text-black px-8 py-3 rounded-full font-semibold"
      >
        Calculate Macros
      </button>

      {result && (
        <div className="mt-8 grid grid-cols-3 gap-6 text-center">
          <Macro label="Protein" value={`${result.protein} g`} />
          <Macro label="Carbs" value={`${result.carbs} g`} />
          <Macro label="Fats" value={`${result.fats} g`} />
        </div>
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

function Macro({ label, value }: any) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-6">
      <p className="text-gray-400">{label}</p>
      <p className="text-2xl font-bold text-primary mt-2">{value}</p>
    </div>
  )
}