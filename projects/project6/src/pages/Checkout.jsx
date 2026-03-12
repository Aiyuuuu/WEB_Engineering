import React, { useState } from 'react';

function Checkout({ cartItems, clearCart }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [finalPrice, setFinalPrice] = useState(0);
  const totalPrice = cartItems.reduce((acc, current) => acc + current.price, 0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFinalPrice(totalPrice);
    setIsSubmitted(true);
    setTimeout(() => {
      clearCart();
    }, 3000);
  };

  if (isSubmitted) {
    return (
      <div className="bg-gray-100 min-h-screen p-12 flex items-center justify-center">
        <div className="bg-white p-12 text-center border-4 border-green-600 max-w-lg w-full">
          <h1 className="text-3xl font-bold mb-4 text-green-700">Thank You!</h1>
          <p className="text-lg">Your order for <span className="font-bold">${finalPrice}</span> was successful.</p>
          <p className="mt-4 mb-8">We will send an email to <span className="font-bold">{formData.email}</span> soon.</p>
          <button onClick={() => window.location.href = '/'} className="bg-blue-600 text-white font-bold py-2 px-8 rounded">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen p-8 px-4">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center underline">Checkout Page</h1>
        
        <form onSubmit={handleSubmit} className="bg-white p-8 shadow rounded border border-gray-300 max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-6 italic">Enter Your Details:</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block mb-1">First Name:</label>
              <input type="text" name="firstName" required className="w-full border border-gray-400 p-2 rounded" 
              onChange={handleChange} />
            </div>
            <div>
              <label className="block mb-1">Last Name:</label>
              <input type="text" name="lastName" required className="w-full border border-gray-400 p-2 rounded" 
              onChange={handleChange} />
            </div>
          </div>

          <div className="mb-4">
            <label className="block mb-1">Email:</label>
            <input type="email" name="email" required className="w-full border border-gray-400 p-2 rounded" 
            onChange={handleChange} />
          </div>

          <div className="mb-4">
            <label className="block mb-1">Home Address:</label>
            <input type="text" name="address" required className="w-full border border-gray-400 p-2 rounded" 
            onChange={handleChange} />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block mb-1">City:</label>
              <input type="text" name="city" required className="w-full border border-gray-400 p-2 rounded" 
              onChange={handleChange} />
            </div>
            <div>
              <label className="block mb-1">ZIP Code:</label>
              <input type="text" name="zip" required className="w-full border border-gray-400 p-2 rounded" 
              onChange={handleChange} />
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 italic text-blue-800">Payment Information:</h2>
          <div className="mb-4">
            <label className="block mb-1">Card Number:</label>
            <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" required className="w-full border
             border-gray-400 p-2 rounded" onChange={handleChange} />
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div>
              <label className="block mb-1">Expiry Date:</label>
              <input type="text" name="expiry" placeholder="10/25" required className="w-full border border-gray-400 
              p-2 rounded" onChange={handleChange} />
            </div>
            <div>
              <label className="block mb-1">CVV:</label>
              <input type="text" name="cvv" placeholder="123" required className="w-full border border-gray-400
               p-2 rounded" onChange={handleChange} />
            </div>
          </div>

          <div className="bg-gray-100 p-6 text-center border-t-2 border-gray-400">
              <p className="text-xl mb-4 font-bold">Total Cost: <span className="text-green-600">${totalPrice}</span></p>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-12 
              rounded-lg text-xl shadow-lg">
                Complete Purchase
              </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
