// src/App.tsx
import React from 'react';
import useImages from './components/hooks/useImage';
import './App.css';

function App() {
  const images = useImages();

  return (
    <div className="app-container">
      <h1>useImage Hook</h1>
      <div className="image-grid">
        {images.map((imagePath, index) => (
          <div key={index} className="image-wrapper">
            <img 
              src={imagePath} 
              alt={`Billede ${index + 1}`} 
              className="gallery-image"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
