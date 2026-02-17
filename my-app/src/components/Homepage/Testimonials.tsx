import { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, TechVentures',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)' }}>
          <span>SJ</span>
        </div>
      ),
      rating: 5,
      review: 'Absolutely game-changing platform! The automation features have saved us countless hours and the analytics dashboard provides insights we never had before.',
      images: [
        <img
          src="https://plus.unsplash.com/premium_photo-1683147749081-e977cbc4c4dd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGN1c3RvbWVyfGVufDB8fDB8fHww"
          alt="Customer"
          className="review-img"
          width={100}
          height={100}
        />,
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGN1c3RvbWVyfGVufDB8fDB8fHww"
          alt="Customer Interaction"
          className="review-img"
          width={100}
          height={100}
        />,
      ]
      
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Operations Manager',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)' }}>
          <span>MC</span>
        </div>
      ),
      rating: 5,
      review: 'The best investment we\'ve made for our business! Real-time inventory tracking and seamless integration has transformed our operations completely.',
      images: [
        <img
        src="https://images.unsplash.com/photo-1556741533-e228ee50f8b8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDF8MHxzZWFyY2h8MXx8Y3VzdG9tZXJ8ZW58MHx8MHx8fDA%3D"
        alt="Customer"
        className="review-img"
        width={100}
        height={100}
      />,
      <img
      src="https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGN1c3RvbWVyfGVufDB8fDB8fHww=M3wxMjA3fDF8MHxzZWFyY2h8MXx8Y3VzdG9tZXJ8ZW58MHx8MHx8fDA%3D"
      alt="Customer"
      className="review-img"
      width={100}
      height={100}
    />,
      ]
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'E-commerce Director',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #2563EB 0%, #F59E0B 100%)' }}>
          <span>ER</span>
        </div>
      ),
      rating: 5,
      review: 'Incredible platform that scales with your business! We\'ve grown from 100 to 1000+ orders per day seamlessly. Highly recommend to anyone!',
      images: [
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#F0F9FF"/>
          <path d="M0 90 Q50 60, 100 90 T200 90 V120 H0 Z" fill="#2563EB" opacity="0.2"/>
          <circle cx="100" cy="50" r="30" fill="#F59E0B"/>
        </svg>,
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#FEF3C7"/>
          <rect x="40" y="40" width="50" height="50" rx="8" fill="#2563EB" opacity="0.4"/>
          <rect x="110" y="40" width="50" height="50" rx="8" fill="#F59E0B" opacity="0.4"/>
        </svg>
      ]
    },
    {
      id: 4,
      name: 'David Park',
      role: 'Founder, SupplyChain Pro',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #1E40AF 0%, #2563EB 100%)' }}>
          <span>DP</span>
        </div>
      ),
      rating: 5,
      review: 'Outstanding service and support! The platform is intuitive, powerful, and has helped us reduce operational costs by 35%. Team is amazing!',
      images: [
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#DBEAFE"/>
          <polygon points="100,25 130,95 70,95" fill="#2563EB" opacity="0.3"/>
          <circle cx="100" cy="85" r="20" fill="#F59E0B"/>
        </svg>,
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#FFFBEB"/>
          <rect x="50" y="45" width="100" height="40" rx="20" fill="#2563EB" opacity="0.2"/>
          <circle cx="70" cy="65" r="18" fill="#F59E0B"/>
          <circle cx="130" cy="65" r="18" fill="#F59E0B"/>
        </svg>
      ]
    },
    {
      id: 5,
      name: 'Jessica Williams',
      role: 'COO, RetailMax',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #F59E0B 0%, #2563EB 100%)' }}>
          <span>JW</span>
        </div>
      ),
      rating: 5,
      review: 'Revolutionary platform for e-commerce! The multi-channel integration and automated workflows have streamlined everything. Absolutely worth it!',
      images: [
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#EFF6FF"/>
          <circle cx="60" cy="60" r="30" fill="#2563EB" opacity="0.3"/>
          <circle cx="140" cy="60" r="30" fill="#F59E0B" opacity="0.3"/>
          <rect x="85" y="50" width="30" height="20" rx="5" fill="#2563EB"/>
        </svg>,
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#FFFBEB"/>
          <path d="M40 80 L100 40 L160 80" stroke="#F59E0B" strokeWidth="4" fill="none" strokeLinecap="round"/>
          <circle cx="100" cy="70" r="25" fill="#2563EB" opacity="0.4"/>
        </svg>
      ]
    },
    {
      id: 6,
      name: 'Robert Martinez',
      role: 'Managing Director',
      avatar: (
        <div className="avatar-circle" style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1E40AF 100%)' }}>
          <span>RM</span>
        </div>
      ),
      rating: 5,
      review: 'Exceptional platform with world-class features! Our efficiency has improved dramatically and the insights are invaluable. Best decision ever!',
      images: [
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#F0F9FF"/>
          <rect x="50" y="40" width="100" height="50" rx="10" fill="#2563EB" opacity="0.3"/>
          <circle cx="100" cy="65" r="20" fill="#F59E0B"/>
        </svg>,
        <svg viewBox="0 0 200 120" className="review-img">
          <rect width="200" height="120" fill="#FEF3C7"/>
          <path d="M40 100 Q100 40, 160 100" stroke="#2563EB" strokeWidth="4" fill="none"/>
          <rect x="85" y="70" width="30" height="30" rx="8" fill="#F59E0B" opacity="0.5"/>
        </svg>
      ]
    }
  ];

  const cardsPerPage = 3;
  const totalPages = Math.ceil(testimonials.length / cardsPerPage);

  const nextPage = () => {
    setCurrentPage((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  const prevPage = () => {
    setCurrentPage((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const getCurrentPageTestimonials = () => {
    const startIndex = currentPage * cardsPerPage;
    return testimonials.slice(startIndex, startIndex + cardsPerPage);
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        {/* Section Header */}
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            What Our <span className="title-gradient">Clients Say</span>
          </h2>
          <p className="testimonials-subtitle">
            Real stories from real businesses that transformed their operations with our platform
          </p>
        </div>

        {/* Navigation Buttons and Cards Grid Container */}
        <div className="testimonials-content-wrapper">
          {/* Navigation Buttons */}
          <div className="nav-buttons-top">
            <button 
              className="nav-btn nav-btn-left" 
              onClick={prevPage} 
              aria-label="Previous reviews"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
           
          </div>

          {/* Cards Grid */}
          <div className="testimonials-grid">
          {getCurrentPageTestimonials().map((testimonial, index) => (
            <div 
              key={testimonial.id} 
              className="review-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Profile Section */}
              <div className="card-header">
                <div className="profile-avatar">
                  {testimonial.avatar}
                </div>
                <div className="profile-details">
                  <h3 className="profile-name">{testimonial.name}</h3>
                  <p className="profile-role">{testimonial.role}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="card-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 1.5L11 6.5L16.5 7.5L12.75 11L13.5 16.5L9 14L4.5 16.5L5.25 11L1.5 7.5L7 6.5L9 1.5Z" 
                          fill="#F59E0B"/>
                  </svg>
                ))}
              </div>

              {/* Review Text */}
              <div className="card-review">
                <p className="review-text">{testimonial.review}</p>
              </div>

              {/* Images */}
              <div className="card-images">
                {testimonial.images.map((image, idx) => (
                  <div key={idx} className="image-wrapper">
                    {image}
                  </div>
                ))}
              </div>

              {/* Decorative gradient */}
              <div className="card-gradient"></div>
            </div>
          ))}
          </div>
          <button 
              className="nav-btn nav-btn-right" 
              onClick={nextPage} 
              aria-label="Next reviews"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
        </div>

        {/* Pagination Dots */}
        <div className="pagination-dots">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentPage ? 'dot-active' : ''}`}
              onClick={() => setCurrentPage(index)}
              aria-label={`Go to page ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Background Elements */}
      <div className="bg-element bg-element-1"></div>
      <div className="bg-element bg-element-2"></div>
    </section>
  );
};

export default Testimonials;