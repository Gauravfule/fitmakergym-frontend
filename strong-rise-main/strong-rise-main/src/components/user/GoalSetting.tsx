import ToolLayout from "../../components/Tools/ToolLayout"

export default function GoalSetting() {
  return (
    <ToolLayout
      title="Goal Setting Tool"
      subtitle="Define your fitness goals and track progress."
    >
      <ul className="space-y-4 text-gray-300">
        <li>✔ Lose fat with structured plans</li>
        <li>✔ Build lean muscle</li>
        <li>✔ Improve strength & endurance</li>
        <li>✔ Stay consistent with milestones</li>
      </ul>

      <button className="mt-8 bg-primary text-black px-8 py-3 rounded-full font-semibold">
        Start Goal Planning
      </button>
    </ToolLayout>
  )
}