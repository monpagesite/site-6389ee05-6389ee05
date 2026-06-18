import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
};

const ContactSection: React.FC = () => {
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
      id="contact"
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
            {siteContent.contact.label}
          </p>
          <h2
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 font-['Amiri'] font-bold text-4xl md:text-5xl text-text mb-4"
          >
            {siteContent.contact.heading}
          </h2>
          <p
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600 text-xl text-text-muted"
          >
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {siteContent.contact.info.map((item) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap];
              return (
                <div
                  key={item.id}
                  data-reveal
                  className="opacity-0 translate-y-4 transition-all duration-600 bg-background rounded-2xl p-6 shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary group-hover:bg-secondary group-hover:text-white flex items-center justify-center transition-all duration-300">
                        <Icon size={24} />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-text text-lg mb-2">
                        {item.title}
                      </h3>
                      <p className="text-text-muted text-base whitespace-pre-line leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* CTA Buttons */}
            <div
              data-reveal
              className="opacity-0 translate-y-4 transition-all duration-600 flex flex-col sm:flex-row gap-4 pt-4"
            >
              <a
                href="tel:+966112345678"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone size={20} />
                اتصل بنا الآن
              </a>
              <a
                href="https://wa.me/966501234567"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
              >
                <MessageCircle size={20} />
                واتساب
              </a>
            </div>
          </div>

          {/* Map */}
          <div
            data-reveal
            className="opacity-0 translate-y-4 transition-all duration-600"
          >
            <div className="relative h-full min-h-[400px] rounded-2xl overflow-hidden shadow-lg shadow-primary/5">
              <iframe
                src={siteContent.contact.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع مطعم النخيل"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
