import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { initialPosts } from './data';
import Card from './components/Card';
import Blog from './components/Blog';
import CreatePost from './components/CreatePost';
import './App.css';

function Main({ posts, theme, toggleTheme }) {
  return (
    <div className={`app-container ${theme === 'light' ? 'light-theme' : 'dark-theme'}`}>
      <header>
        <h1>Pakistani Food Blog</h1>
        <p className="subtitle">Explore the delicious flavors of Pakistan!</p>
        <div className="header-buttons">
          <button onClick={toggleTheme} className="theme-toggle">
            {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
          </button>
          <Link to="/create" className="compose-btn">
            Compose New Blog
          </Link>
        </div>
      </header>
      <div className="card-grid">
        {posts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Main posts={posts} theme={theme} 
        toggleTheme={toggleTheme} />} />
        <Route path="/post/:id" element={<Blog posts={posts} />} />
        <Route path="/create" element={<CreatePost setPosts={setPosts} />} />
      </Routes>
    </Router>
  );
}

export default App;
