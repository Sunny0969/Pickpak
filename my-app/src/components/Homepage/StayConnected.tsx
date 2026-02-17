import './StayConnected.css';

const StayConnected = () => {
  const services = [
    {
      id: 1,
      image: (
        <div className="service-image-wrapper">
          <svg className="service-svg" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" fill="#2563EB" opacity="0.1"/>
            <path d="M100 60L120 90H140L125 105L133 130L100 110L67 130L75 105L60 90H80L100 60Z" 
                  fill="#2563EB"/>
            <circle cx="100" cy="100" r="70" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 4"/>
          </svg>
        </div>
      ),
      title: 'Real-Time Updates',
      description: 'Get instant notifications and alerts on your inventory status, orders, and shipments. Never miss a critical update with our advanced monitoring system.'
    },
    {
      id: 2,
      image: (
        <div className="service-image-wrapper">
          <svg className="service-svg" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" fill="#F59E0B" opacity="0.1"/>
            <rect x="70" y="50" width="60" height="80" rx="8" fill="#2563EB"/>
            <rect x="75" y="60" width="50" height="40" rx="4" fill="#F59E0B"/>
            <line x1="85" y1="115" x2="115" y2="115" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"/>
            <line x1="85" y1="122" x2="105" y2="122" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        </div>
      ),
      title: 'Comprehensive Analytics',
      description: 'Access detailed insights and reports about your business performance. Make data-driven decisions with our powerful analytics dashboard.'
    },
    {
      id: 3,
      image: (
        <div className="service-image-wrapper">
          <svg className="service-svg" viewBox="0 0 200 200" fill="none">
            <circle cx="100" cy="100" r="80" fill="#2563EB" opacity="0.1"/>
            <circle cx="100" cy="85" r="25" fill="#F59E0B"/>
            <path d="M75 120 Q75 110, 85 110 L115 110 Q125 110, 125 120 L130 145 Q130 155, 120 155 L80 155 Q70 155, 70 145 Z" 
                  fill="#2563EB"/>
            <circle cx="90" cy="80" r="3" fill="white"/>
            <circle cx="110" cy="80" r="3" fill="white"/>
            <path d="M90 90 Q100 95, 110 90" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none"/>
          </svg>
        </div>
      ),
      title: 'Full Control Panel',
      description: 'Manage every aspect of your operations from a single, intuitive interface. Take complete control of your business with ease.'
    }
  ];

  return (
    <section className="stay-connected">
      <div className="connected-container">
        {/* Section Header */}
        <div className="connected-header">
          <h2 className="connected-title">
            Stay Connected, Informed,<br />
            <span className="title-highlight">and In Control</span>
          </h2>
          <p className="connected-subtitle">
            Experience seamless management with our comprehensive suite of tools designed to keep you ahead of the curve
          </p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className="service-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="service-card-inner">
                {/* Image Section */}
                <div className="service-image-container">
                  {service.image}
                  <div className="image-gradient-overlay"></div>
                </div>

                {/* Content Section */}
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                </div>

                {/* Button Section */}
                <div className="service-footer">
                  <button className="schedule-btn">
                    <span className="btn-text">Schedule a Call</span>
                    <svg 
                      className="btn-arrow" 
                      width="20" 
                      height="20" 
                      viewBox="0 0 20 20" 
                      fill="none"
                    >
                      <path 
                        d="M4 10H16M16 10L11 5M16 10L11 15" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Decorative corner accent */}
              <div className="card-corner-accent"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="bg-decoration decoration-1"></div>
      <div className="bg-decoration decoration-2"></div>
      <div className="bg-decoration decoration-3"></div>
    </section>
  );
};

export default StayConnected;