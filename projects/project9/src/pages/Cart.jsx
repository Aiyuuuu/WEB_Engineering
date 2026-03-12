import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cartItems, updateQuantity, removeFromCart }) {
  const totalPrice = cartItems.reduce((acc, current) => acc + current.price * current.quantity, 0);

  return (
    <div className="bg-gray-100 min-h-screen p-8">
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-8 text-center bg-white p-4 shadow">Your Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <div className="bg-white p-12 text-center border-2 border-dashed border-gray-400">
            <h2 className="text-xl mb-4 text-gray-600">Your cart is empty!</h2>
            <Link to="/" className="bg-blue-600 text-white font-bold py-2 px-8 rounded">
              Go Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row gap-8">
            <div className="grow space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="bg-white p-6 flex justify-between items-center 
                shadow border border-gray-200">
                  <div className="flex items-center">
                    <img src={item.img} alt={item.name} className="w-16 h-16 mr-6 object-contain" />
                    <div>
                      <h3 className="font-bold text-gray-800">{item.name}</h3>
                      <p className="text-gray-500">${item.price}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center">
                      <button onClick={() => updateQuantity(item.id, -1)} className="bg-gray-200 w-8
                       h-8 rounded">-</button>
                      <span className="mx-4 font-bold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="bg-gray-200 w-8
                       h-8 rounded">+</button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-red-500 
                    underline">Delete</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="w-full md:w-80 h-fit bg-white p-6 shadow border-2 border-blue-600">
              <h2 className="text-xl font-bold mb-6 border-b-2 pb-2">Receipt</h2>
              <div className="flex justify-between mb-4">
                <span>Items:</span>
                <span>{cartItems.length}</span>
              </div>
              <div className="flex justify-between text-2xl font-bold border-t pt-4 border-gray-300 mb-8">
                <span>Total:</span>
                <span className="text-red-600">${totalPrice}</span>
              </div>
              <button className="w-full bg-blue-600 text-white font-bold py-3 rounded-md shadow" 
              onClick={() => alert('Order Placed!')}>
                Buy Now
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
