import { useState } from 'react'
import './App.css'

function App() {
  const [temp, setTemp] = useState('')
  const [unit, setUnit] = useState('Celsius')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState([])

  const handleConvert = () => {
    if (temp === '') return
    
    let converted = 0
    let message = ''
    let t = parseFloat(temp)

    if (unit === 'Celsius') {
      converted = (t * 9/5) + 32
      message = t + "°C is " + converted.toFixed(2) + "°F"
    } else {
      converted = (t - 32) * 5/9
      message = t + "°F is " + converted.toFixed(2) + "°C"
    }

    setResult(message)
    setHistory([message, ...history])
  }

  return (
    <div className="container">
      <h1>Temperature Converter</h1>
      
      <div className="input-group">
        <input 
          type="number" 
          value={temp} 
          onChange={(e) => setTemp(e.target.value)} 
          placeholder="Enter temperature"
        />
        
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option value="Celsius">Celsius</option>
          <option value="Fahrenheit">Fahrenheit</option>
        </select>
        
        <button onClick={handleConvert}>Convert</button>
      </div>

      {result && <h2 className="result">{result}</h2>}

      <div className="history">
        <h3>History</h3>
        <ul>
          {history.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
