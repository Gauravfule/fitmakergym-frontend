import { useState } from "react"
import ToolLayout from "../../components/Tools/ToolLayout"

export default function BMICalculator() {
  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState<number | null>(null)

  const calculateBMI = () => {
    const h = +height / 100
    setBmi(+((+weight / (h * h))).toFixed(1))
  }

  return (
    <ToolLayout
      title="BMI Calculator"
      subtitle="Check your Body Mass Index and health category."
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Input label="Weight (kg)" value={weight} setValue={setWeight} />
        <Input label="Height (cm)" value={height} setValue={setHeight} />
      </div>

      <button
        onClick={calculateBMI}
        className="mt-8 bg-primary text-black px-8 py-3 rounded-full font-semibold"
      >
        Calculate BMI
      </button>

      {bmi && (
        <p className="mt-6 text-xl text-primary">
          Your BMI: <strong>{bmi}</strong>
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