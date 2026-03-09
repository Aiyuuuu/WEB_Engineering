import styles from './Home.module.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className={styles.homeContainer}>
      <nav className={styles.navBar}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <div className={styles.heroSection}>
        <h1>Welcome to Ayan's Tech Store</h1>
        <p>Best gadgets at the cheapest prices. Check out our catalog!</p>
        <Link to="/products">
        <button className={styles.shopBtn}>Shop Now</button>
        </Link>
      </div>

      <div className={styles.features}>
        <div className={styles.featureBox}>
          <h3>Fast Delivery</h3>
          <p>Get your items in 2 days</p>
        </div>
        <div className={styles.featureBox}>
          <h3>Quality Items</h3>
          <p>We only sell the best</p>
        </div>
      </div>
    </div>
  );
}

export default Home;