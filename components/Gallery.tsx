'use client';

import { useState, useEffect } from 'react';
import FancyboxMasonry from '@/components/FancyboxMasonry';

const initialPhotos = [
  { src: '/images/gallery/Wedding/wedding (1).jpg', alt: 'Wedding photography', width: 1200, height: 800 },
  { src: '/images/gallery/Wedding/wedding (3).jpg', alt: 'Portrait photography', width: 800, height: 1200 },
  { src: '/images/gallery/Kukyaala/kukyaala (3).jpg', alt: 'Event coverage', width: 1200, height: 800 },
  { src: '/images/gallery/Wedding/wedding (4).jpg', alt: 'Commercial shoot', width: 1600, height: 900 },
  { src: '/images/gallery/Wedding/wedding (5).jpg', alt: 'Street photography', width: 1200, height: 1200 },
  
  { src: '/images/gallery/Kwanjura/kwanjura (1).jpg', alt: 'Traditional Kwanjura ceremony attire', width: 800, height: 1000 },
  { src: '/images/gallery/Kwanjura/kwanjura (2).jpg', alt: 'Kwanjura traditional introduction event', width: 800, height: 1000 },
  { src: '/images/gallery/Kwanjura/kwanjura (3).jpg', alt: 'Traditional Ugandan introduction ceremony custom', width: 800, height: 1000 },
  { src: '/images/gallery/Kwanjura/kwanjura (4).jpg', alt: 'Bride at Kwanjura introduction celebration', width: 800, height: 1000 },
  
  { src: '/images/gallery/Wedding/wedding (7).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Corporate/corporate (6).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Kukyaala/kukyaala (11).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (6).jpg', alt: 'Commercial shoot', width: 1600, height: 900 },
  { src: '/images/gallery/Wedding/wedding (8).jpg', alt: 'Commercial shoot', width: 1600, height: 900 },
  { src: '/images/gallery/Wedding/wedding (25).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (23).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (26).jpg', alt: 'Product photography', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (27).jpg', alt: 'Commercial shoot', width: 1600, height: 900 },
  { src: '/images/gallery/Wedding/wedding (30).jpg', alt: 'Commercial shoot', width: 1600, height: 900 },
  { src: '/images/gallery/Kukyaala/kukyaala (13).jpg', alt: 'Product photography', width: 800, height: 1000 }
];

// Fisher-Yates Shuffle Algorithm
const shuffleArray = (array: typeof initialPhotos) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function Gallery() {
  const [photos, setPhotos] = useState(initialPhotos);

  useEffect(() => {
    setPhotos(shuffleArray(initialPhotos));
  }, []);

  return <FancyboxMasonry photos={photos} />;
}
