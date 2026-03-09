import styles from './About.module.css';
import { Link } from 'react-router-dom';

function About() {
  return (
    <div className={styles.aboutPage}>
      <nav className={styles.topNav}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <div className={styles.content}>
        <h1>Who are we?</h1>
        <p>This tech store was started by Ayan Tahir in 2010 to bring affordable electronics to everyone.</p>
        <p>We are a small team dedicated to customer satisfaction and high-quality gear. Our mission is to make sure every developer has the tools they need for success.</p>
        
        <div className={styles.stats}>
          <div>
            <h2>1000+</h2>
            <p>Happy Customers</p>
          </div>
          <div>
            <h2>50+</h2>
            <p>Best-selling Products</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;