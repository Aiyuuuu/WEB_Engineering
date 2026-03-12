
import { useState } from 'react'

function App() {
  // states for the counter and a list of old counts
  const [num, setNum] = useState(0)
  const [history, setHistory] = useState([])

  // this function adds 1 to the current number
  function plusButton() {
    let newVal = num + 1
    setNum(newVal)
    // saving the new number to history list
    setHistory([...history, newVal])
  }

  // this function subtracts 1
  function minusButton() {
    let newVal = num - 1
    setNum(newVal)
    setHistory([...history, newVal])
  }

  // reset everything back to zero
  function clearAll() {
    setNum(0)
    setHistory([])
  }

  return (
    <div className="bg-orange-50 min-h-screen p-10 text-center">
      <div className="bg-white p-5 border-4 border-black inline-block rounded-lg shadow-xl">
        <h1 className="text-3xl font-bold underline mb-5">MY COUNTER APP</h1>
        
        {/* BIG NUMBER DISPLAY */}
        <div className="bg-yellow-200 border-2 border-dashed border-black p-10 mb-5">
           <h2 className="text-7xl font-bold">{num}</h2>
        </div>

        {/* BUTTONS SECTION */}
        <div className="space-x-4 mb-10">
          <button 
            onClick={minusButton}
            className="bg-red-500 text-white p-4 font-bold border-b-8 border-red-700 active:translate-y-1 active:border-b-0"
          >
            MINUS 1
          </button>

          <button 
            onClick={clearAll}
            className="bg-gray-400 text-black p-4 font-bold border-b-8 border-gray-600 active:translate-y-1 active:border-b-0"
          >
            RESET
          </button>

          <button 
            onClick={plusButton}
            className="bg-green-500 text-white p-4 font-bold border-b-8 border-green-700 active:translate-y-1 active:border-b-0"
          >
            PLUS 1
          </button>
        </div>

        {/* HISTORY SECTION */}
        <div className="text-left border-t-4 border-black pt-5">
          <p className="font-bold text-xl mb-3 text-red-600">HISTORY LIST:</p>
          {history.length === 0 ? (
            <p className="italic">Click some buttons to see history!</p>
          ) : (
            <div className="bg-blue-50 p-3 h-40 overflow-scroll border-2 border-blue-200">
               {history.map((val, index) => (
                 <div key={index} className="border-b border-gray-300 py-1">
                    Step {index + 1} ---&gt; Current count: <b>{val}</b>
                 </div>
               ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

