import styles from "./Card.module.css";

function Card({ user }) {
  return (
    <div className={styles.container}>
      <img src={user.img} alt="img" />
      <div className={styles.content}>
        <p className={styles.name}>{user.name}</p>
        <p className={styles.email}>{user.email}</p>
      </div>
    </div>
  );
}

export default Card;
