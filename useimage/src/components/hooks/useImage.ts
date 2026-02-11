import { useState, useEffect } from 'react';

function useImages() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    // Brug import.meta.glob med EAGER og QUERY for at få URLs direkte
    const imageModules = import.meta.glob<{ default: string }>(
      '../../assets/images/*.{png,jpg,jpeg,gif,webp}',
      { eager: true }
    );
    
    console.log('imageModules:', imageModules);
    
    // Udtræk URL'erne fra hver module
    const imagePaths = Object.values(imageModules).map(module => module.default);
    
    console.log('imagePaths:', imagePaths);
    
    setImages(imagePaths);
    
  }, []);

  console.log('images state:', images);

  return images;
}

export default useImages;