import './App.css';

const products = [
  { id: 1, name: "Wireless Mouse", price: 25, img: "https://placehold.co/200x200/e2e8f0/475569?text=Mouse" },
  { id: 2, name: "Gaming Keyboard", price: 75, img: "https://placehold.co/200x200/e2e8f0/475569?text=Keyboard" },
  { id: 3, name: "HD Monitor", price: 150, img: "https://placehold.co/200x200/e2e8f0/475569?text=Monitor" },
  { id: 4, name: "USB-C Hub", price: 40, img: "https://placehold.co/200x200/e2e8f0/475569?text=Hub" },
  { id: 5, name: "Laptop Stand", price: 30, img: "https://placehold.co/200x200/e2e8f0/475569?text=Stand" },
  { id: 6, name: "Webcam", price: 60, img: "https://placehold.co/200x200/e2e8f0/475569?text=Webcam" },
  { id: 7, name: "Microphone", price: 85, img: "https://placehold.co/200x200/e2e8f0/475569?text=Mic" },
  { id: 8, name: "Noise Cancelling Headphones", price: 120, img: "https://placehold.co/200x200/e2e8f0/475569?text=Headphones" },
  { id: 9, name: "Mousepad", price: 15, img: "https://placehold.co/200x200/e2e8f0/475569?text=Mousepad" },
  { id: 10, name: "External Hard Drive", price: 110, img: "https://placehold.co/200x200/e2e8f0/475569?text=Drive" }
];

function App() {
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
  };

  return (
    <div className="container">
      <h1>Product Catalog</h1>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={product.img} alt={product.name} className="product-image" />
            <h3 className="product-name">{product.name}</h3>
            <p className="product-price">${product.price}</p>
            <button className="add-btn" onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
