import { Routes, Route } from 'react-router-dom'
import './App.css'
import { useState } from 'react'
import Home from './components/Home'
import Question1 from './components/Question1'
import Question2 from './components/Question2'
import Question3 from './components/Question3'
import Question4 from './components/Question4'
import Question5 from './components/Question5'
import FinalScore from './components/FinalScore'

function App() {
  const [score, setScore] = useState(0);

  const addScore = () => {
    setScore((prevScore) => prevScore + 1);
  };

  const resetScore = () => {
    setScore(0);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/question1' element={<Question1 addScore={addScore} />} />
        <Route path='/question2' element={<Question2 addScore={addScore} />} />
        <Route path='/question3' element={<Question3 addScore={addScore} />} />
        <Route path='/question4' element={<Question4 addScore={addScore} />} />
        <Route path='/question5' element={<Question5 addScore={addScore} />} />
        <Route path='/finalScore' element={<FinalScore score={score} resetScore={resetScore} />} />
      </Routes>
    </div>
  );
}

export default App
