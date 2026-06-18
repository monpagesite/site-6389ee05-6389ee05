import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

const GallerySection: React.FC = () => {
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
      id="gallery"
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-secondary text-sm font-semibold uppercase tracking-wider mb-4"
          >
            {siteContent.gallery.label}
          </p>
          <h2
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-4xl md:text-5xl text-text mb-4"
          >
            {siteContent.gallery.heading}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-xl text-text-muted"
          >
            {siteContent.gallery.subtext}
          </p>
        </div>

        {/* Gallery Grid - Masonry Style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.gallery.images.map((image) => (
            <div
              key={image.id}
              data-reveal
              className={`opacity-0 translate-y-4 transition-all duration-600 group ${image.span}`}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
