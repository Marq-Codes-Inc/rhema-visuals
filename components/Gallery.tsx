'use client';

import { useState, useEffect } from 'react';
import FancyboxMasonry from '@/components/FancyboxMasonry';

const initialPhotos = [
  // Events
  { src: '/images/gallery/Wedding/wedding (1).jpg', alt: 'Wedding ceremony photography', width: 1200, height: 800 },
  { src: '/images/gallery/Kwanjura/kwanjura (1).jpg', alt: 'Traditional Kwanjura ceremony attire', width: 800, height: 1000 },
  { src: '/images/gallery/Kukyaala/kukyaala (11).jpg', alt: 'Kukyaala introduction ceremony decor', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (3).jpg', alt: 'First dance wedding coverage', width: 1200, height: 800 },
  { src: '/images/gallery/Kwanjura/kwanjura (3).jpg', alt: 'Ugandan introduction ceremony custom', width: 800, height: 1000 },
  { src: '/images/gallery/Wedding/wedding (25).jpg', alt: 'Bridal party preparation portrait', width: 800, height: 1000 },

  // Corporate
  { src: '/images/gallery/Corporate/corporate (1).jpg', alt: 'Executive corporate headshot', width: 1200, height: 800 },
  { src: '/images/gallery/Corporate/corporate (2).jpg', alt: 'Corporate team collaboration session', width: 800, height: 1200 },
  { src: '/images/gallery/Corporate/corporate (3).jpg', alt: 'Keynote conference photography', width: 1200, height: 800 },
  { src: '/images/gallery/Corporate/corporate (4).jpg', alt: 'Business networking event coverage', width: 1600, height: 900 },
  { src: '/images/gallery/Corporate/corporate (5).jpg', alt: 'Industry summit panel discussion', width: 1200, height: 800 },
  { src: '/images/gallery/Corporate/corporate (6).jpg', alt: 'Modern corporate office architecture', width: 1600, height: 900 },

  // Portrait Sessions
  { src: '/images/gallery/Portraits/portrait (1).jpg', alt: 'Studio portrait session', width: 1200, height: 800 },
  { src: '/images/gallery/Portraits/portrait (2).jpg', alt: 'Outdoor natural light portrait', width: 800, height: 1200 },
  { src: '/images/gallery/Portraits/portrait (3).jpg', alt: 'Black and white editorial portrait', width: 1200, height: 800 },
  { src: '/images/gallery/Portraits/portrait (5).jpg', alt: 'Close-up studio headshot', width: 1200, height: 800 },
  { src: '/images/gallery/Portraits/portrait (8).jpg', alt: 'Evening maternity portrait session', width: 800, height: 1200 },
  { src: '/images/gallery/Portraits/portrait (9).jpg', alt: 'Editorial fashion portrait', width: 800, height: 1200 },
];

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
