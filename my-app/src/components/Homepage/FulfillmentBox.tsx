import React from "react";
import "./FulfillmentBox.css";

const options = [
  {
    name: "Amazon FBA Prep",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    name: "Shopify Native",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="2"/>
        <path d="M9 9h6v6H9z"/>
      </svg>
    )
  },
  {
    name: "TikTok Shop",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
  {
    name: "Multi Channel Inventory",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/>
        <rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/>
        <rect x="3" y="14" width="7" height="7"/>
      </svg>
    )
  },
  {
    name: "Merchant Fulfillment (FBM)",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
        <line x1="12" y1="22.08" x2="12" y2="12"/>
      </svg>
    )
  },
  {
    name: "Seller Fulfilled Prime",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        <path d="M2 17l10 5 10-5"/>
        <path d="M2 12l10 5 10-5"/>
      </svg>
    )
  },
];

const FulfillmentBox: React.FC = () => {
  return (
    <section className="fulfillment-section">
      <div className="fulfillment-card">
        {/* Yellow Gradient Header */}
        <div className="fulfillment-header">
          <h2 className="fulfillment-title">
            Find your fulfillment solution
          </h2>
        </div>

        {/* Vector Decoration */}
        <div className="fulfillment-vector" />

        <p className="fulfillment-sub">
          How many packages per month do you ship?
        </p>

        <div className="fulfillment-grid">
          {options.map((item) => (
            <button key={item.name} className="fulfillment-btn">
              <span className="btn-icon">{item.icon}</span>
              <span className="btn-text">{item.name}</span>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FulfillmentBox;
