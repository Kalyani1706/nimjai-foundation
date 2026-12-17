import React from 'react';
import './Head.css';  // Correct: Simply import the CSS file



const Bottle = () => {
  return (
    <div>
      <header className="hero">
        <h1>"Connect With Us – Together, We Empower Futures"</h1>
        <p>
          Have questions, ideas, or want to collaborate? Our team is here to guide
          you and respond to your queries promptly.
        </p>
      </header>

      <main>
     
        <section className="card" aria-label="Contact information">
          <h2>Get in Touch</h2>
          <p className="contact-info">
            📍 <strong>Address:</strong> 63, Trambak Nagar, Mahabal Road, Jalgaon, Maharashtra, India
            <br />
            📞 <strong>Phone:</strong> +91-9730348227
            <br />
            📧 <strong>Email:</strong> <a href="mailto:nimjaifoundation@gmail.com">nimjaifoundation@gmail.com</a>
            <br />
            🕒 <strong>Office Hours:</strong> Monday to Saturday – 9:00 AM to 6:00 PM
          </p>
          <div className="social-links" aria-label="Follow us on social media">
            <a href="https://instagram.com/nimjai_foundation" aria-label="Instagram">
              Instagram
            </a> | <span/><span/>
            <a href="https://facebook.com/Nimjaifoundation" aria-label="Facebook">
              Facebook
            </a>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Bottle;
