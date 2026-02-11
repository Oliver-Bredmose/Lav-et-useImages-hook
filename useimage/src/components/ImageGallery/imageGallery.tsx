import React from 'react';
import useImages from './imageGallery.css';
import './ImageGallery.css'; // we'll create a CSS file for styling

const ImageGallery: React.FC = () => {
  const images = useImages();

  return (
    <div className="gallery-container">
      {images.map((src, index) => (
        <div key={index} className="image-wrapper">
          <img src={src} alt={`Gallery image ${index + 1}`} className="gallery-image" />
        </div>
      ))}
    </div>
  );
};

export default ImageGallery;
