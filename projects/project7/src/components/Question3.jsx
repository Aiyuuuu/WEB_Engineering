import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Question3({ addScore }) {
  const [selected, setSelected] = useState('');
  const navigate = useNavigate();

  const handleNext = () => {
    if (selected === 'Virtual DOM') {
      addScore();
    }
    navigate('/question4');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Question 3 of 5</h2>
        <p className="text-lg mb-6 text-gray-800 font-medium">What does React use to improve performance when re-rendering?</p>
        
        <div className="space-y-4 mb-8 text-sm">
          {['Actual DOM', 'Virtual DOM', 'Shadow DOM', 'Node DOM'].map((option) => (
            <button
              key={option}
              onClick={() => setSelected(option)}
              className="w-full p-3 border rounded-lg text-left transition border-gray-200 hover:bg-gray-50 text-gray-700"
              style={selected === option ? {borderColor: '#3b82f6', backgroundColor: '#eff6ff', color: '#1d4ed8', fontWeight: 'bold'} : {}}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="flex justify-between">
          <Link to="/question2" className="text-gray-500 hover:text-gray-600 font-medium py-2">&larr; Back</Link>
          <button
            onClick={handleNext}
            disabled={!selected}
            className="py-2 px-6 rounded-lg font-semibold transition bg-blue-600 text-white"
            style={!selected ? {backgroundColor: '#f3f4f6', color: '#9ca3af', cursor: 'not-allowed'} : {}}
          >
            Next &rarr;
          </button>
        </div>
      </div>
    </div>
  );
}

export default Question3;
