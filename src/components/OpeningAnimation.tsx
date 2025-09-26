'use client';

import { Rocket } from 'lucide-react';

export default function OpeningAnimation() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
      <div className="relative flex flex-col items-center justify-center animate-fade-in-scale-up">
        <div className="absolute -inset-2">
          <div className="w-full h-full max-w-sm mx-auto lg:mx-0 opacity-30 blur-lg bg-gradient-to-r from-primary via-accent to-primary"></div>
        </div>
        <div className="flex items-center space-x-4">
          <Rocket className="h-16 w-16 md:h-24 md:w-24 text-accent" />
          <h1 className="text-6xl md:text-8xl font-bold font-headline tracking-tighter">
            Haps-X
          </h1>
        </div>
        <p className="mt-4 text-lg md:text-xl text-foreground/80">
          Your Startup, Our Sphere of Opportunities
        </p>
      </div>
    </div>
  );
}
