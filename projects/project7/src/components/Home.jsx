import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">React Quiz</h1>
      <p className="text-lg mb-8 text-gray-700 text-center max-w-md">
        Test your basic knowledge of React.js with this simple 5-question quiz!
      </p>
      <Link 
        to="/question1" 
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-6 
        rounded-lg transition"
      >
        Start Quiz
      </Link>
    </div>
  );
}

export default Home;
