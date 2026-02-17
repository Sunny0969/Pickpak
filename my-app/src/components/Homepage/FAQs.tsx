import { useState } from 'react';
import './FAQ.css';

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: 'What is PickPakPro and how does it work?',
      answer: 'PickPakPro is a comprehensive e-commerce fulfillment platform that automates your entire order management process. It connects your sales channels, manages inventory in real-time, and automates order fulfillment. Simply connect your store, configure automation rules, and let the platform handle the rest - from order processing to shipping.'
    },
    {
      id: 2,
      question: 'Which sales channels can I integrate with?',
      answer: 'PickPakPro supports integration with major e-commerce platforms including Amazon, Shopify, WooCommerce, eBay, Etsy, and many more. Our one-click integration makes it easy to connect multiple sales channels and manage all your orders from a single dashboard.'
    },
    {
      id: 3,
      question: 'How does the automated fulfillment process work?',
      answer: 'Once you connect your store and configure automation rules, PickPakPro automatically processes orders as they come in. The system checks inventory, generates shipping labels, updates tracking information, and notifies customers - all without manual intervention. You can set custom rules for different products, shipping methods, and fulfillment centers.'
    },
    {
      id: 4,
      question: 'Is there a limit on the number of orders I can process?',
      answer: 'PickPakPro offers flexible pricing plans to accommodate businesses of all sizes. Our plans scale with your business - from startups processing a few orders per day to large enterprises handling thousands of orders. Contact our sales team to find the perfect plan for your volume needs.'
    },
    {
      id: 5,
      question: 'How does real-time inventory tracking work?',
      answer: 'Our platform syncs inventory levels across all your connected sales channels in real-time. When an order is placed on any channel, inventory is automatically updated everywhere. You can set low-stock alerts, track inventory across multiple warehouses, and get detailed analytics on inventory movement and turnover rates.'
    },
    {
      id: 6,
      question: 'Can I customize the automation rules?',
      answer: 'Absolutely! PickPakPro provides extensive customization options. You can create rules for different product categories, set priority levels for orders, choose fulfillment centers based on location, set up automatic reordering, and configure custom workflows that match your business processes perfectly.'
    },
    {
      id: 7,
      question: 'What kind of analytics and reporting does the platform provide?',
      answer: 'Our analytics dashboard provides comprehensive insights into your operations including sales performance, order fulfillment rates, inventory turnover, shipping costs, customer satisfaction metrics, and revenue trends. You can generate custom reports, set up automated email reports, and export data for further analysis.'
    },
    {
      id: 8,
      question: 'How secure is my data on PickPakPro?',
      answer: 'Security is our top priority. We use enterprise-grade encryption, secure API connections, and comply with industry-standard security protocols including SOC 2 and GDPR. Your data is stored in secure, redundant servers with regular backups. We never share your data with third parties without your explicit consent.'
    },
    {
      id: 9,
      question: 'What kind of customer support do you offer?',
      answer: 'We provide 24/7 customer support through multiple channels including live chat, email, and phone. Our support team is available to help with setup, troubleshooting, and optimization. We also offer comprehensive documentation, video tutorials, and regular webinars to help you get the most out of the platform.'
    },
    {
      id: 10,
      question: 'Can I try PickPakPro before committing to a plan?',
      answer: 'Yes! We offer a 14-day free trial with full access to all features. No credit card required. During the trial, you can connect your stores, process real orders, and explore all the platform features. Our team is also available to help you set up and optimize your account during the trial period.'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faqs-section">
      <div className="faqs-container">
        <div className="faqs-content">
          {/* Left Side - Header */}
          <div className="faqs-header">
            <h2 className="faqs-title">FREQUENTLY ASKED QUESTIONS</h2>
            <p className="faqs-description">
              Got questions? We've got answers. Explore everything you need to know about PickPakPro in one place.
            </p>
          </div>

          {/* Right Side - Questions List */}
          <div className="faqs-list">
            {faqs.map((faq, index) => (
              <div 
                key={faq.id} 
                className={`faq-item ${openIndex === index ? 'faq-open' : ''}`}
              >
                <div 
                  className="faq-question-wrapper"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="faq-question">{faq.question}</h3>
                  <button 
                    className={`faq-toggle ${openIndex === index ? 'faq-toggle-open' : ''}`}
                    aria-label={openIndex === index ? 'Close answer' : 'Open answer'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFAQ(index);
                    }}
                  >
                    <svg width="32" height="32" viewBox="0 0 20 20" fill="none">
                      {openIndex === index ? (
                        <path d="M5 10H15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
                      ) : (
                        <>
                          <path d="M10 5V15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
                          <path d="M5 10H15" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round"/>
                        </>
                      )}
                    </svg>
                  </button>
                </div>
                {openIndex === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
