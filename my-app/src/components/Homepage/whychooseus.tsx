import "./whychooseus.css";

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-left">
        <p className="mini-title">
          <span className="qmark">?</span>
          Why Pick Pack Pro
        </p>
        {/* <h2 className="main-title">Connect With Us</h2>
        <h3 className="sub-title">How to get in touch</h3> */}

        <p className="desc">
          At Pick Pack Pro, we remove the hassle from logistics by delivering end-to-end
3PL fulfilment UK solutions tailored specifically for ecommerce brands. Whether
you sell on Amazon, Shopify, TikTok Shop, or other marketplaces, we ensure your
products are prepped, packed, and shipped with care and speed.
        </p>

        {/* 4-Step Process Column */}
        <div className="process-column">
          <div className="step-box step-1">
            <div className="step-number">1</div>
            <div className="step-content">
              <h4>Amazon-Ready Preparation</h4>
              <p>We label, pack, and prepare your products to meet all Amazon requirements.</p>
            </div>
            <div className="dotted-line line-1"></div>
          </div>

          <div className="step-box step-2">
            <div className="step-number">2</div>
            <div className="step-content">
              <h4>Secure Storage & Inventory Check</h4>
              <p>Your inventory is safely stored and fully checked when it arrives.</p>
            </div>
            <div className="dotted-line line-2"></div>
          </div>

          <div className="step-box step-3">
            <div className="step-number">3</div>
            <div className="step-content">
              <h4>Accurate Pick, Pack & Shipping</h4>
              <p>Orders are picked, packed, and shipped carefully with full tracking.</p>
            </div>
            <div className="dotted-line line-3"></div>
          </div>

          <div className="step-box step-4">
            <div className="step-number">4</div>
            <div className="step-content">
              <h4>Easy Returns & Bulk Handling</h4>
              <p>We manage returns smoothly and handle bulk/wholesale shipments with ease.</p>
            </div>
          </div>
        </div>

        <div className="left-shapes">
          <div className="shape shape-a"></div>
          <div className="shape shape-b"></div>
        </div>
      </div>

      <div className="why-right">
        {/* <div className="contact-list">

          <div className="contact-item item-1">
            <div className="icon-circle">✉️</div>
            <div className="ci-text">
              <h4>Email Address</h4>
              <p>Insert desired text here</p>
            </div>
          </div>

          <div className="contact-item item-2">
            <div className="icon-circle">📞</div>

            <div className="ci-text">
              <h4>Contact Number</h4>
              <p>Insert desired text here</p>
            </div>
          </div>

          <div className="contact-item item-3">
            <div className="icon-circle">📍</div>
            <div className="ci-text">
              <h4>Office Location</h4>
              <p>Insert desired text here</p>
            </div>
          </div>

          <div className="contact-item item-4">
            <div className="icon-circle">🌐</div>
            <div className="ci-text">
              <h4>Company Website</h4>
              <p>Insert desired text here</p>
            </div>
          </div>

        </div> */}

        {/* <div className="logo-text">YOUR COMPANY<br/>LOGO HERE</div> */}
      </div>
    </section>
  );
}
