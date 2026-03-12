'use client';

import { useEffect } from 'react';

export default function AnimationScripts() {
  useEffect(() => {
    // Fade in animation observer with small delay for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('v');
              observer.unobserve(entry.target);
            }, 50);
          }
        });
      },
      { threshold: 0.1 }
    );

    // Make all elements visible immediately, then add animation on scroll
    const fadeElements = document.querySelectorAll('.fi');
    fadeElements.forEach((el) => {
      // Make visible immediately
      el.classList.add('v');
      // Then observe for re-animation if needed
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
