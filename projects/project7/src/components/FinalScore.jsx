import { Link } from 'react-router-dom';

function FinalScore({ score, resetScore }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-4 text-green-600">Quiz Completed!</h1>
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <p className="text-2xl mb-4">Your final score is:</p>
        <span className="text-6xl font-extrabold text-blue-500 block mb-6">{score} / 5</span>
        <div className="space-y-4">
          <Link 
            to="/" 
            onClick={resetScore} 
            className="block w-full bg-blue-500 hover:bg-blue-600 text-white 
            font-semibold py-2 px-6 rounded-lg transition"
          >
            Try Again
          </Link>
        </div>
      </div>
    </div>
  );
}

export default FinalScore;
