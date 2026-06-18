import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            const elements = entry.target.querySelectorAll('[data-reveal]');
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('animate-in');
              }, index * 100);
            });
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-surface"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        {/* Section Label */}
        <p
          data-reveal
          className="opacity-0 translate-y-4 transition-all duration-600 text-secondary text-sm font-semibold uppercase tracking-wider mb-4"
        >
          {siteContent.about.label}
        </p>

        {/* Heading */}
        <h2
          data-reveal
          className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-4xl md:text-5xl text-text mb-6"
        >
          {siteContent.about.heading}
        </h2>

        {/* Paragraphs */}
        <div className="space-y-4 mb-12">
          {siteContent.about.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              data-reveal
              className="opacity-0 translate-y-4 transition-all duration-600 text-lg md:text-xl text-text-muted leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          {siteContent.about.stats.map((stat) => (
            <div
              key={stat.label}
              data-reveal
              className="opacity-0 translate-y-4 transition-all duration-600 bg-background rounded-xl p-6 text-center shadow-lg shadow-primary/5"
            >
              <div className="text-4xl font-bold text-primary mb-2 font-['Amiri']">
                {stat.number}
              </div>
              <div className="text-text-muted text-sm font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
