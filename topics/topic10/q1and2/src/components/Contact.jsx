import styles from './Contact.module.css';
import { Link } from 'react-router-dom';
function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We will get back to you soon.");
  };
  return (
    <div className={styles.contactWrapper}>
      <div className={styles.navBar}>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <div className={styles.formSection}>
        <h1>Contact Us</h1>
        <p>Got a question? Send us a message and we'll reply as soon as possible!</p>
        <form onSubmit={handleSubmit} className={styles.contactForm}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <input type="text" placeholder="e.g. Ayan" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Email Address</label>
            <input type="email" placeholder="name@email.com" required />
          </div>
          <div className={styles.inputGroup}>
            <label>Message</label>
            <textarea placeholder="Write your message here..." rows="5" required />
          </div>
          <button type="submit" className={styles.submitBtn}>Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;