import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';

function Question5({ addScore }) {
  const [selected, setSelected] = useState('');
  const navigate = useNavigate();

  const handleFinish = () => {
    if (selected === '.jsx') {
      addScore();
    }
    navigate('/finalScore');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">Question 5 of 5</h2>
        <p className="text-lg mb-6 text-gray-800 font-medium">What is the standard file extension used for React components?</p>
        
        <div className="space-y-4 mb-8 text-sm">
          {['.html', '.css', '.jsx', '.json'].map((option) => (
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
          <Link to="/question4" className="text-gray-500 hover:text-gray-600 font-medium py-2">&larr; Back</Link>
          <button
            onClick={handleFinish}
            disabled={!selected}
            className="py-2 px-6 rounded-lg font-semibold transition bg-blue-600 text-white"
            style={!selected ? {backgroundColor: '#f3f4f6', color: '#9ca3af', cursor: 'not-allowed'} : {}}
          >
            Finish Quiz
          </button>
        </div>
      </div>
    </div>
  );
}

export default Question5;
