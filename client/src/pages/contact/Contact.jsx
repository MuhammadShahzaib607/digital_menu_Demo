import React from "react";
import "./contact.scss";
import { Link } from "react-router-dom";
import Footer from "../../components/footer/Footer";

const Contact = () => {
  return (
    <div className="contact">
     <Link to="/"><header className="webName">Foodie's Paradise</header></Link>

      <section className="contact-header">
        <h1>Reserve Your Table</h1>
        <p>
          Enjoy a delightful dining experience at Foodie's Paradise. We welcome you to reserve your table and make your evening memorable with our signature dishes and warm hospitality.
        </p>
      </section>

      <section className="contact-info">
        <div className="info-card">
          <h3>📍 Address</h3>
          <p>Shahrah-e-Faisal, Karachi, Pakistan</p>
        </div>
        <div className="info-card">
          <h3>📞 Phone</h3>
          <p>+92 300 1234567</p>
        </div>
        <div className="info-card">
          <h3>📧 Email</h3>
          <p>info@foodiesparadise.com</p>
        </div>
        <div className="info-card">
          <h3>🕒 Opening Hours</h3>
          <p>Mon–Sun: 12:00 PM – 11:00 PM</p>
        </div>
      </section>

      <section className="about-booking">
        <h2>Booking Information</h2>
        <p>
          At Foodie's Paradise, we offer both indoor and outdoor seating arrangements. Whether you are planning a romantic dinner, a family get-together, or a corporate meeting, we ensure your comfort and satisfaction.
        </p>
        <p>
          Please call us directly to reserve your table in advance. Walk-ins are welcome, but table availability may vary depending on peak hours.
        </p>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
