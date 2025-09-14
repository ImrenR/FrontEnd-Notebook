import React from "react";
import Header from "../components/Header";

const Contact = () => {
  return (
    <div className="container">
      <Header />

      <div className="contact-content">
        <h2>Contact Us</h2>
        <p>Get in touch with us for any questions or feedback.</p>

        <div className="contact-info">
          <div className="contact-item">
            <h3>📧 Email</h3>
            <p>contact@example.com</p>
          </div>

          <div className="contact-item">
            <h3>📱 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>

          <div className="contact-item">
            <h3>🏢 Address</h3>
            <p>
              123 React Street
              <br />
              Hook City, HC 12345
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
