import { Link } from 'react-router-dom';
import styles from './Card.module.css';

function Card({ post }) {
  return (
    <div className={styles.card}>
      <img src={post.image} alt={post.title} className={styles.image} />
      <div className={styles.content}>
        <h3>{post.title}</h3>
        <p>{post.summary}</p>
        <Link to={`/post/${post.id}`} className={styles.button}>
          Read More
        </Link>
      </div>
    </div>
  );
}

export default Card;
