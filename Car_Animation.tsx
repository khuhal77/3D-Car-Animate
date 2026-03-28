'use client';

import { useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Initial Load Animation
    const tl = gsap.timeline();

    // Staggered reveal for the headline
    tl.from('.headline-char', {
      y: 40,
      opacity: 0,
      duration: 1,
      stagger: 0.05,
      ease: 'power3.out',
    })
    // Subtle delay and fade in for statistics
    .from(
      '.stat-box',
      {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      },
      '-=0.5' // Overlap with the previous animation
    );

    // 2. Scroll-Driven Animation (The Car)
    gsap.to(carRef.current, {
      x: '50vw', // Move across the screen
      scale: 1.2, // Slight scale effect
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1, // The '1' adds a 1-second delay catch-up for smooth interpolation
      },
    });
  }, { scope: containerRef });

  // Helper to split text into spans for the letter-by-letter animation
  const headlineText = "WELCOME ITZ FIZZ";

  return (
    <main className="relative w-full h-[150vh] bg-neutral-900 text-white overflow-hidden" ref={containerRef}>
      {/* Sticky Hero Container - Keeps content visible while scrolling past the 150vh */}
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center pt-20">
        
        {/* Headline */}
        <h1 
          ref={headlineRef} 
          className="text-5xl md:text-7xl lg:text-9xl font-bold tracking-[0.5em] md:tracking-[0.8em] text-center ml-[0.5em] overflow-hidden"
        >
          {headlineText.split('').map((char, index) => (
            <span key={index} className="headline-char inline-block">
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>

        {/* Impact Metrics */}
        <div ref={statsRef} className="flex gap-12 mt-16 z-10">
          <div className="stat-box flex flex-col items-center text-center">
            <span className="text-4xl font-light">98%</span>
            <span className="text-sm text-neutral-400 uppercase tracking-widest mt-2">Efficiency</span>
          </div>
          <div className="stat-box flex flex-col items-center text-center">
            <span className="text-4xl font-light">3.2s</span>
            <span className="text-sm text-neutral-400 uppercase tracking-widest mt-2">0-60 mph</span>
          </div>
          <div className="stat-box flex flex-col items-center text-center">
            <span className="text-4xl font-light">Aerodynamic</span>
            <span className="text-sm text-neutral-400 uppercase tracking-widest mt-2">Design</span>
          </div>
        </div>

        {/* Visual Element (e.g., Car) */}
        <div 
          ref={carRef} 
          className="absolute bottom-10 left-[-20%] w-[600px] h-[300px] pointer-events-none will-change-transform"
        >
          {/* Replace this div with an actual <Image /> tag in your project */}
          <div className="w-full h-full bg-gradient-to-r from-red-600 to-red-800 rounded-lg flex items-center justify-center text-2xl font-bold shadow-2xl transform skew-x-[-15deg]">
            [ Car Image Asset ]
          </div>
        </div>

      </div>
    </main>
  );
}
