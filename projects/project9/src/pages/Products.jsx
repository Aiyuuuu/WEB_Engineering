import React from 'react';

function Products({ addToCart, products }) {
  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-blue-700">All Products</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-300 p-4 rounded-md shadow-sm">
              <div className="w-full h-48 mb-4 border-b border-gray-100 pb-4">
                <img 
                  src={product.img} 
                  alt={product.name} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <h2 className="text-md font-bold mb-2 h-12 overflow-hidden">{product.name}</h2>
              <p className="text-xl font-bold mb-4">${product.price}</p>
              <button 
                onClick={() => addToCart(product)}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded"
              >
                Buy Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
