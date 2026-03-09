import { useState } from 'react'
import './App.css'

function App() {
  const [bgColor, setBgColor] = useState('#ffffff')

  return (
    <div className="container" style={{ backgroundColor: bgColor }}>
      <h1>Color Picker</h1>
      <div className="button-group">
        <button onClick={() => setBgColor('#ff4d4d')}>Red</button>
        <button onClick={() => setBgColor('#4d79ff')}>Blue</button>
        <button onClick={() => setBgColor('#4db34d')}>Green</button>
        <button onClick={() => setBgColor('#ffd633')}>Yellow</button>
        <button onClick={() => setBgColor('#ffffff')}>Reset</button>
      </div>
      <p>Current Background: {bgColor}</p>
    </div>
  )
}

export default App
