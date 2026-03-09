import styles from './Products.module.css';
import { Link } from 'react-router-dom';
const products = [{ id: 1, name: "Wireless Mouse", price: 25, img: "https://images.pexels.com/photos/7430755/pexels-photo-7430755.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 2, name: "Gaming Keyboard", price: 75, img: "https://images.pexels.com/photos/841228/pexels-photo-841228.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 3, name: "HD Monitor", price: 150, img: "https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 4, name: "USB-C Hub", price: 40, img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2F61HkRTEcHJL._AC_.jpg&f=1&nofb=1&ipt=96d716207665505a45a5357d7ac704f02d7bbf67b67a6bb7a9a17e926d2ddfa4" },
  { id: 5, name: "Laptop Stand", price: 30, img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2F71b5-q05iVL._AC_SL1500_.jpg&f=1&nofb=1&ipt=2ee7668215012a12c111be0159ad68d0fb8508ea8ef664adbe554f073bcbfc90" },
  { id: 6, name: "Webcam", price: 60, img: "https://images.pexels.com/photos/7172701/pexels-photo-7172701.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 7, name: "Microphone", price: 85, img: "https://images.pexels.com/photos/352505/pexels-photo-352505.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 8, name: "Noise Cancelling Headphones", price: 120, img: "https://images.pexels.com/photos/3394662/pexels-photo-3394662.jpeg?auto=compress&cs=tinysrgb&w=400" },
  { id: 9, name: "Mousepad", price: 15, img: "https://m.media-amazon.com/images/I/71iMelPup4L._AC_SX300_SY300_QL70_ML2_.jpg" },
  { id: 10, name: "External Hard Drive", price: 110, img: "https://m.media-amazon.com/images/I/610Bkgz8AvL._AC_SX679_.jpg" }
];
function Products() {
  const handleAddToCart = (product) => {
    console.log("Added to cart:", product);
  };
  return (
    <div className={styles.container}>
      <nav className={styles.navBar}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      <h1>Product Catalog</h1>
      <div className={styles.productGrid}>
        {products.map(product => (
          <div key={product.id} className={styles.productCard}>
            <img src={product.img} alt={product.name} className={styles.productImage} />
            <h3 className={styles.productName}>{product.name}</h3>
            <p className={styles.productPrice}>${product.price}</p>
            <button className={styles.addBtn} onClick={() => handleAddToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;

