import React, { useEffect, useRef } from 'react';
import { ChevronLeft, Star } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('[data-hero-animate]');
    if (elements) {
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.classList.add('animate-in');
        }, index * 100);
      });
    }
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center pt-20 pb-16 md:pb-24 overflow-hidden"
    >
      {/* Background Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-primary/5 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          {/* Left Content - 55% */}
          <div className="md:col-span-7 space-y-6">
            {/* Badge */}
            <span
              data-hero-animate
              className="opacity-0 translate-y-4 transition-all duration-600 inline-block bg-secondary/10 text-secondary border border-secondary/20 px-4 py-1.5 rounded-full text-sm font-medium"
            >
              {siteContent.hero.badge}
            </span>

            {/* Headline */}
            <h1
              data-hero-animate
              className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-5xl md:text-7xl leading-tight text-text"
            >
              {siteContent.hero.headline.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i < siteContent.hero.headline.split('\n').length - 1 && <br />}
                </React.Fragment>
              ))}
            </h1>

            {/* Subtext */}
            <p
              data-hero-animate
              className="opacity-0 translate-y-4 transition-all duration-600 text-xl md:text-2xl text-text-muted leading-relaxed max-w-xl"
            >
              {siteContent.hero.subtext}
            </p>

            {/* CTA Buttons */}
            <div
              data-hero-animate
              className="opacity-0 translate-y-4 transition-all duration-600 flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                {siteContent.hero.primaryCta}
                <ChevronLeft size={20} className="transform rotate-180" />
              </a>
              <a
                href="#menu"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#menu');
                }}
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                {siteContent.hero.secondaryCta}
                <ChevronLeft size={20} className="transform rotate-180" />
              </a>
            </div>

            {/* Trust Indicator */}
            <div
              data-hero-animate
              className="opacity-0 translate-y-4 transition-all duration-600 flex items-center gap-2 text-secondary text-sm pt-2"
            >
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              <span className="font-medium">{siteContent.hero.trustIndicator}</span>
            </div>
          </div>

          {/* Right Image - 45% */}
          <div className="md:col-span-5 order-first md:order-last">
            <div className="relative aspect-[4/5] md:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10">
              <img
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade for smooth transition */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-surface to-transparent pointer-events-none" />
    </section>
  );
};

export default HeroSection;
