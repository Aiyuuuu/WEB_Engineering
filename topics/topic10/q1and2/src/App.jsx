
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Products from './components/Products';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const isAuthorized = false;

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/about" element={<About />} />
      <Route 
        path="/contact" 
        element={isAuthorized ? <Contact /> : <h2>This page is protected. login please!</h2>} 
      />
    </Routes>
  );
}

export default App;






