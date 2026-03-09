import { useState } from 'react'
import './App.css'

function App() {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div className="container">
      <button onClick={() => setIsVisible(!isVisible)}>
        {isVisible ? 'Hide Message' : 'Show Message'}
      </button>
      {isVisible && <p className="message">Hello! My name is Ayan and i love WEB Engineering.</p>}
    </div>
  )
}

export default App



