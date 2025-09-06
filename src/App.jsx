// src/App.jsx
import { useEffect, useState } from 'react';
import './assets/css/style.css';
import Welcome from './components/Welcome';
import ProductList from './components/ProductList';

import product1 from './assets/product1.jpeg';
import product2 from './assets/product2.jpeg';
import product3 from './assets/product3.jpeg';

const slides = [product1, product2, product3];

function App() {
  const [current, setCurrent] = useState(0);
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (showWelcome) {
    return <Welcome setShowWelcome={setShowWelcome} />;
  }

  return (
    <div className="app-container">
      <div className="slideshow">
        {slides.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`スライド${index + 1}`}
            className={`slide ${index === current ? 'show' : ''}`}
          />
        ))}
      </div>

      <div className="product-container">
        <h1>矢野植物店</h1>
        <p className="catchcopy">日常に溶け込む植物</p>
        <ProductList />
      </div>
    </div>
  );
}

export default App;
