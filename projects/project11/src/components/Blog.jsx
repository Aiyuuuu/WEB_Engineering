import { useParams, Link } from 'react-router-dom';
import styles from './Blog.module.css';

function Blog({ posts }) {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className={styles.container}>
        <h2>Post not found!</h2>
        <Link to="/" className={styles.link}>Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <Link to="/" className={styles.link}>← Back to Home</Link>
      <h1 className={styles.title}>{post.title}</h1>
      <img src={post.image} alt={post.title} className={styles.image} />
      <p className={styles.content}>{post.content}</p>
    </div>
  );
}

export default Blog;
