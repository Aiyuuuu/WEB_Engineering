import { useState } from 'react'
import Child from './Child'
import './App.css'

function App() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className={`app-container ${theme}`}>
      <h1>Parent Component</h1>
      <Child theme={theme} toggleTheme={toggleTheme} />
    </div>
  )
}

export default App
