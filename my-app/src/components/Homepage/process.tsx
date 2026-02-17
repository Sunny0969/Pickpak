import { useEffect, useRef, useState } from 'react';
import './process.css';

const Process = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      // Calculate when section enters and exits viewport
      const sectionStart = sectionTop - windowHeight;
      const sectionEnd = sectionTop + sectionHeight;

      if (scrollY >= sectionStart && scrollY <= sectionEnd) {
        const progress = (scrollY - sectionStart) / (sectionEnd - sectionStart);
        // Inverse animation: scroll down = progress increases (top to bottom)
        // scroll up = progress decreases (bottom to top)
        setScrollProgress(Math.min(Math.max(progress, 0), 1));
      } else if (scrollY < sectionStart) {
        setScrollProgress(0);
      } else {
        setScrollProgress(1);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="process-section" ref={sectionRef}>
      <div className="process-container">
        <div className="process-header">
          <div className="process-header-content">
            <div className="process-header-top">
              <h1 className="process-title">
                How it works in
                <br />
                 4 Steps
                <br />
              </h1>
            </div>
            <p className="process-subtitle">
              Get Started in minutes with our
              <br />
              streamlined onboarding process
            </p>
            <button className="process-btn">Get Started</button>

          </div>
          <img
            src="/Images/hand-drawn.png"
            alt="Process Illustration"
            width={600}
            height={500}
            className="process-header-img"
          />
        </div>

        <div className="process-path">
          <svg className="path-svg" viewBox="0 0 1400 1000" preserveAspectRatio="none">
            {/* Background path (gray) */}
            <path
              className="path-background"
              d="M 50 10 C 100 250, 380 150, 520 20 S 620 600, 1000 420 S 1280 250, 1350 180"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="4"
            />
            
            {/* Animated path (blue) - extended to reach Track & Optimize */}
            <path
              className="path-progress"
              d="M 50 10 C 100 250, 380 150, 520 20 S 620 600, 1000 420 S 1280 250, 1350 180"
              fill="none"
              stroke="#2563eb"
              strokeWidth="6"
              style={{
                strokeDasharray: 2500,
                strokeDashoffset: 2500 - (scrollProgress * 2500)
              }}
            />
          </svg>

          {/* Step 1 */}
          {/* <div className="process-step step-1">
            <div className="step-circle">
              <div className="step-number">1</div>
              <div className="step-dot"></div>
            </div>
            <div className="step-content">
              <h3 className="step-title">Connect your Store</h3>
              <p className="step-description">
                Link your sales cannels in
                <br />
                seconds with One-click
                <br />
                integration
              </p>
            </div>
          </div> */}
          <div className="process-step step-1">
  <div className="step-circle">
    <div className="step-number">1</div>
    {/* Replace step-dot with an image */}
    <img
      src="/Images/ConnectStore_icon.webp"
      alt="Connect Your Store"
      className="step-dot-image"
      style={{ width: '60px', height: '60px' }} // adjust size as needed
    />
  </div>
  <div className="step-content">
    <h3 className="step-title">Connect your Store</h3>
    <p className="step-description">
      Link your sales channels in
      <br />
      seconds with One-click
      <br />
      integration
    </p>
  </div>
</div>


          {/* Step 2 */}
          <div className="process-step step-2">
            <div className="step-circle">
              <div className="step-number">2</div>
 <img
      src="/Images/Automation_icon.webp"
      alt="Configure Automation"
      className="step-dot-image"
      style={{ width: '60px', height: '60px' }} // adjust size as needed
    />            </div>
            <div className="step-content">
              <h3 className="step-title">Configure Automation</h3>
              <p className="step-description">
                Link your sales cannels in
                <br />
                seconds with One-click
                <br />
                integration
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="process-step step-3">
            <div className="step-circle">
              <div className="step-number">3</div>
<img
      src="/Images/OrderFulfilment_Icon.webp"
      alt="Fulfill Order"
      className="step-dot-image"
      style={{ width: '60px', height: '60px' }} // adjust size as needed
    />                 
    </div>
            <div className="step-content">
              <h3 className="step-title">Fulfill Orders</h3>
              <p className="step-description">
                Link your sales cannels in
                <br />
                seconds with One-click
                <br />
                integration
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="process-step step-4">
            <div className="step-circle">
              <div className="step-number">4</div>
<img
      src="/Images/Tracking_Icon.webp"
      alt="Track Optimize"
      className="step-dot-image"
      style={{ width: '60px', height: '60px' }} // adjust size as needed
    />              </div>
            <div className="step-content">
              <h3 className="step-title">Track & Optimize</h3>
              <p className="step-description">
                Monitor performance and
                <br />
                optimize your operations
                <br />
                in real-time
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;