import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [drink, setDrink] = useState<number>(1)

  // Load saved value from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("drink")
    if (saved) setDrink(JSON.parse(saved))
  }, [])

  // Drink water handler
  const drinkWater = () => {
    setDrink(prev => {
      if (prev < 10) {
        const updated = prev + 1
        localStorage.setItem("drink", JSON.stringify(updated))
        return updated
      }

      return prev
    })
  }

  // Reset handler
  const resetWater = () => {
    setDrink(1)
    localStorage.setItem("drink", "1")
  }

  // Calculate progress percentage
  const progress = (drink / 10) * 100

  // Fun messages
  const messages = [
    "💧 Keep going!",
    "🌊 You're hydrated!",
    "💦 Almost there!",
    "🏆 Goal reached! Amazing!"
  ]
  const message =
    drink < 4
      ? messages[0]
      : drink < 7
      ? messages[1]
      : drink < 10
      ? messages[2]
      : messages[3]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-100 to-blue-300 p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">💧 Water Tracker</h1>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
        {/* Glass count */}
        <div className="text-center mb-4">
          <p className="text-xl font-semibold">You drank</p>
          <p className="text-4xl font-bold text-blue-600">{drink} / 10 glasses</p>
        </div>

        {/* Progress bar */}
        <div className="w-full bg-gray-200 h-6 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-blue-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Fun message */}
        <p className="text-center mb-6 text-lg">{message}</p>

        {/* Buttons */}
        <div className="flex justify-between">
          <button
            onClick={drinkWater}
            disabled={drink === 10}
            className={`flex-1 mr-2 py-2 rounded-xl font-semibold text-white transition ${
              drink === 10
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            Drink 💧
          </button>
          <button
            onClick={resetWater}
            className="flex-1 ml-2 py-2 rounded-xl font-semibold bg-red-500 hover:bg-red-600 text-white transition"
          >
            Reset 🔄
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
