import { Link } from 'react-router-dom';
function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-blue-600 text-white p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to My Tech Store</h1>
        <p className="text-lg mb-6">We sell the best tech products at great prices!</p>
        <Link to="/products" className="bg-green-500 hover:bg-green-600 text-white
         font-bold py-2 px-6 rounded">
          See Products
        </Link>
      </header>
      <section className="container mx-auto p-8">
        <h2 className="text-2xl font-bold text-center mb-6">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-6 border border-gray-300 rounded shadow">
            <h3 className="font-bold text-xl mb-2">Fast Delivery</h3>
            <p>We ship our products very fast to your home.</p>
          </div>
          <div className="bg-white p-6 border border-gray-300 rounded shadow">
            <h3 className="font-bold text-xl mb-2">Good Quality</h3>
            <p>All our items are checked and work perfectly.</p>
          </div>
          <div className="bg-white p-6 border border-gray-300 rounded shadow">
            <h3 className="font-bold text-xl mb-2">Customer Support</h3>
            <p>Contact us if you have any questions.</p>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      <footer className="bg-gray-800 text-white p-6 text-center mt-10">
        <p>Copyright 2026 - Ayan's Tech Store</p>
      </footer>
    </div>
  );
}

export default Home;
