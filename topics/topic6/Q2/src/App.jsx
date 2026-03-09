import { useState } from 'react'
import Comp1 from './components/comp1'
import Comp2 from './components/comp2'
import './App.css'

function App() {
  const [name, setName] = useState("")

  return (
    <>
      <div className='mainContainer'>
        <h2>Parent Component</h2>
        <Comp1 name={name} setName={setName} />
        <Comp2 name={name} />
      </div>
    </>
  )
}

export default App

