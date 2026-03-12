import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import styles from './CreatePost.module.css';

function CreatePost({ setPosts }) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !summary || !content) {
      alert("Please fill in the title, summary, and content!");
      return;
    }
    
    const newPost = {
      id: Date.now(),
      title,
      summary,
      content,
      image: image || 
"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=500&auto=format&fit=crop"
    };

    setPosts((prev) => [newPost, ...prev]);
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <Link to="/" className={styles.backLink}>← Back to Home</Link>
      <h2 className={styles.title}>Compose New Blog</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <input 
          type="text" 
          placeholder="Blog Title (e.g. Chicken Tikka)" 
          className={styles.input}
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Small Summary of the food" 
          className={styles.input}
          value={summary} 
          onChange={(e) => setSummary(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Image URL (optional)" 
          className={styles.input}
          value={image} 
          onChange={(e) => setImage(e.target.value)} 
        />
        <textarea 
          placeholder="Full Blog Content" 
          rows="10" 
          className={styles.textarea}
          value={content} 
          onChange={(e) => setContent(e.target.value)} 
        />
        <button 
          type="submit" 
          className={styles.submitBtn}
        >
          Publish Blog
        </button>
      </form>
    </div>
  );
}

export default CreatePost;
