import React from 'react'
import './HomePage.css'
import FulfillmentBox from "./FulfillmentBox";
import StatsSection from "./StatsSection";
import Process from "./process";
import Slider from "./Slider";
import WhyChooseUs from "./whychooseus";
import StayConnected from "./StayConnected";
import Newsletter from "./Newsletter";
import Testimonials from "./Testimonials";
import FAQs from "./FAQs";
import Contact from "./ContactUs";
import Footer from "../Layouts/Footer";


const HomePage: React.FC = () => {
  return (
    <div className="site-root">
      {/* Hero section */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-left">
            <div className="hero-pill">
              <span className="hero-pill-dot" />
              <span>Pick And Pack Fulfilment Services In The UK</span>
            </div>
            <h1 className="hero-title">
              Same-day <span className="hero-title-strong">fulfilment</span> for
              DTC &amp; eCommerce <span className="hero-title-strong">Brands.</span>
            </h1>
            {/* <p className="hero-subtext">
              Pick Pack Pro is a trusted UK fulfilment centre providing reliable
              ecommerce fulfilment services for fast-growing DTC and online brands
              through flexible, scalable solutions.
            </p> */}

            <div className="hero-bullets">
              <div className="hero-bullet">
                <span className="hero-bullet-icon" />
                <span>Handles orders from Amazon, Shopify, TikTok, and more.</span>
              </div>
              <div className="hero-bullet">
                <span className="hero-bullet-icon" />
                <span>Supports fast-growing brands with flexible logistics.</span>
              </div>
              <div className="hero-bullet">
                <span className="hero-bullet-icon" />
                <span>Ensures fast, reliable shipping and same day fulfilment UK.</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <button className="btn btn-primary">Get a Quote</button>
              <button className="btn btn-outline">Our Services</button>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-main-image">
              <div className="hero-main-image-inner" />
            </div>
            <div className="hero-experience-badge">
              <span>4+ YEARS OF EXPERIENCE</span>
            </div>
            <div className="hero-bottom-strip">
              <div className="hero-bottom-card">Amazon, FedEx, UPS partners</div>
              <div className="hero-bottom-card">Same‑day cut‑off fulfilment</div>
            </div>
        
          </div>
        
        </div>
        
      </section>
      <FulfillmentBox />
      <StatsSection />
      <Process />
      <Slider />
      <WhyChooseUs />
      <StayConnected />
      
      <Testimonials />
      <FAQs />
      <Contact />
      <Newsletter />
      <Footer />
    </div>
  )
}

export default HomePage
