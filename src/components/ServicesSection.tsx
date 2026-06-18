import React, { useEffect, useRef, useState } from 'react';
import { Calendar, Bike, Users, ChevronLeft } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calendar,
  Bike,
  Users,
};

const ServicesSection: React.FC = () => {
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
      id="services"
      ref={sectionRef}
      className="relative py-16 md:py-24 bg-surface"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-secondary text-sm font-semibold uppercase tracking-wider mb-4"
          >
            {siteContent.services.label}
          </p>
          <h2
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-4xl md:text-5xl text-text mb-4"
          >
            {siteContent.services.heading}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-xl text-text-muted max-w-2xl mx-auto"
          >
            {siteContent.services.subtext}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteContent.services.items.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={service.id}
                data-reveal
                className="opacity-0 translate-y-4 transition-all duration-600 group"
              >
                <div className="bg-background rounded-2xl p-8 h-full flex flex-col shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 hover:scale-[1.02]">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white transition-all duration-300">
                      <Icon size={32} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-['Amiri'] text-2xl md:text-3xl font-bold text-text mb-4">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-muted text-base leading-relaxed mb-6 flex-1">
                    {service.description}
                  </p>

                  {/* CTA */}
                  <a
                    href={service.link}
                    onClick={(e) => {
                      e.preventDefault();
                      const element = document.querySelector(service.link);
                      if (element) {
                        element.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-2 text-primary hover:text-accent font-semibold transition-colors duration-200 group-hover:gap-3"
                  >
                    {service.cta}
                    <ChevronLeft size={18} className="transform rotate-180" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
