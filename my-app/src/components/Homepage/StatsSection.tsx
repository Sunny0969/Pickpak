import React, { useEffect, useRef, useState } from "react";
import "./StatsSection.css";

const items = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <polyline points="22 4 12 14.01 9 11.01"/>
      </svg>
    ),
    value: "99.9%",
    title: "Verified picking accuracy rate.",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    ),
    value: "Highly rated",
    title: "Based on more than 1,000 reviews",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    value: "35+",
    title: "Sales channel integrations",
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    value: "4",
    title: "Warehouses in the UK & European Union",
  },
];

const StatsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="stats-section" ref={sectionRef}>
      <div className="stats-container">
        <h2 className={`stats-heading ${isVisible ? 'fade-in-up' : ''}`}>
          Unlock your full potential with our eCommerce fulfillment services.
        </h2>

        <p className={`stats-sub ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.1s' }}>
          Our unique technology and people-centric focus helps businesses
          scale using third party logistics (3PL).
        </p>

        <div className="stats-grid">
          {items.map((item, i) => (
            <div 
              key={i} 
              className={`stats-card ${isVisible ? 'fade-in-up' : ''}`}
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <div className="stats-icon-wrapper">
                <div className="stats-icon">{item.icon}</div>
              </div>
              <div className="stats-value">{item.value}</div>
              <div className="stats-title">{item.title}</div>
            </div>
          ))}
        </div>

        <button className={`stats-cta ${isVisible ? 'fade-in-up' : ''}`} style={{ animationDelay: '0.6s' }}>
          Get a Quote
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 10H16M16 10L11 5M16 10L11 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
    </section>
  );
};

export default StatsSection;
