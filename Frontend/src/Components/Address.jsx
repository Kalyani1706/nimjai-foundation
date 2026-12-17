import React, { useState } from 'react';
import './Address.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [popup, setPopup] = useState({ visible: false, message: '', type: '' });

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Show popup
  const showPopup = (msg, type) => {
    setPopup({ visible: true, message: msg, type });
    setTimeout(() => {
      setPopup({ visible: false, message: '', type: '' });
    }, 3000);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitted(false);

    // Show "sending" popup immediately
    showPopup('📤 Sending your message...', 'info');

    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok && (data.success || data.message)) { 
        setIsSubmitted(true);
        setFormData({ name: '', email: '', message: '' });
        showPopup('✅ Message sent successfully!', 'success');
      } else {
        const errMsg = data.error || 'Something went wrong';
        setError(errMsg);
        showPopup(`❌ ${errMsg}`, 'error');
      }
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Server error. Please try again later.');
      showPopup('❌ Server error. Please try again later.', 'error');
    }
  };

  return (
    <>
      {/* Popup */}
      {popup.visible && (
        <div className={`popup ${popup.type}`}>
          {popup.message}
        </div>
      )}

      <section className="contact-card" aria-label="Contact form">
        <h2>Send Us a Message</h2>
        <p className="small-note">
          Fill out the form below and our team will get back to you within 1-2 business days.
        </p>

        {error && <p className="error-message">{error}</p>}
        {isSubmitted && <p className="success-message">Thank you for reaching out! We'll get back to you soon.</p>}

        <form className="contact-form" id="contactForm" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="field">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="btn-wrap">
            <button type="submit" className="submit-btn" id="submitBtn">Submit</button>
          </div>
        </form>
      </section>
    </>
  );
};

export default ContactForm;
