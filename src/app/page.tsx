'use client';

import { useState, useEffect } from 'react';
import OpeningAnimation from '@/components/OpeningAnimation';
import Hero from '@/components/Hero';
import FeaturedStartups from '@/components/FeaturedStartups';
import LatestNews from '@/components/LatestNews';

export default function Home() {
  const [showAnimation, setShowAnimation] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnimation(false);
    }, 4000); // Animation duration: 4 seconds

    return () => clearTimeout(timer);
  }, []);

  if (showAnimation) {
    return <OpeningAnimation />;
  }

  return (
    <div className="flex flex-col items-center">
      <Hero />
      <FeaturedStartups />
      <LatestNews />
    </div>
  );
}
