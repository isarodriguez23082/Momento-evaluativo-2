import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
   
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();
 
    localStorage.setItem('lastContactMessage', JSON.stringify(formData));
    
    console.log('Form Submitted:', formData);
    alert('Message sent successfully! (Saved to LocalStorage)');
  };

  return (
    <section className="contact-container">
      <h2 className="contact-title">CONTACT</h2>
      <p className="contact-subtitle">Any questions? We would love to hear from you</p>

      <div className="contact-content">
     
        <div className="contact-info">
          <h3>CONTACT INFORMATION</h3>
          <div className="info-item">
            <div className="icon-box">📍</div>
            <div>
              <strong>ADDRESS</strong>
              <p>Urban Style Street 123, Madrid, Spain</p>
            </div>
          </div>
          <div className="info-item">
            <div className="icon-box">📞</div>
            <div>
              <strong>PHONE</strong>
              <p>+34 91 123 45 67</p>
            </div>
          </div>
          <div className="info-item">
            <div className="icon-box">✉️</div>
            <div>
              <strong>EMAIL</strong>
              <p>info@urbanthreads.com</p>
            </div>
          </div>
        </div>

       
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>SEND US A MESSAGE</h3>
          <div className="form-row">
            <div className="form-group">
              <label>FIRST NAME</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>LAST NAME</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
            </div>
          </div>
          <div className="form-group">
            <label>EMAIL</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>SUBJECT</label>
            <select name="subject" value={formData.subject} onChange={handleChange}>
              <option value="General Inquiry">General Inquiry</option>
              <option value="Order Status">Order Status</option>
              <option value="Returns">Returns</option>
            </select>
          </div>
          <div className="form-group">
            <label>MESSAGE</label>
            <textarea name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
          </div>
          <button type="submit" className="btn-send">SEND MESSAGE</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;