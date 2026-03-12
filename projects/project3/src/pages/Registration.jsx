import { useState } from "react";
import styles from "./Registration.module.css";
function Registration({ onAddUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email) {
      // Generate a random ID between 0 and 99
      const randomId = Math.floor(Math.random() * 100);
      const randomImg = `https://randomuser.me/api/portraits/men/${randomId}.jpg`;
      
      onAddUser({ name, email, img: randomImg, id: Date.now() });
      setName("");
      setEmail("");
    }
  };
  return (
    <div className={styles.formContainer}>
      <h2>User Registration</h2>
      <form onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>
        <div className={styles.inputGroup}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
          />
        </div>
        <button type="submit">Add User</button>
      </form>
    </div>
  );
}

export default Registration;
