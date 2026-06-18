import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../lib/siteContent';

const MenuSection: React.FC = () => {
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
      id="menu"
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
            {siteContent.menu.label}
          </p>
          <h2
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-4xl md:text-5xl text-text mb-4"
          >
            {siteContent.menu.heading}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-xl text-text-muted"
          >
            {siteContent.menu.subtext}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteContent.menu.dishes.map((dish) => (
            <div
              key={dish.id}
              data-reveal
              className={`opacity-0 translate-y-4 transition-all duration-600 group ${
                dish.featured ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="bg-surface rounded-2xl overflow-hidden shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:scale-[1.02] h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-['Amiri'] text-2xl md:text-3xl font-bold text-text mb-2">
                    {dish.name}
                  </h3>
                  <p className="text-text-muted text-base mb-4 line-clamp-2 flex-1">
                    {dish.description}
                  </p>
                  <div className="text-primary text-xl font-bold">
                    {dish.price}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View Full Menu CTA */}
        <div
          data-reveal
          className="opacity-0 translate-y-4 transition-all duration-600 text-center mt-12"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const element = document.querySelector('#contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
          >
            اطلب الآن أو احجز طاولة
          </a>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
