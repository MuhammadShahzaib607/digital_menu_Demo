import React from "react";
import "./home.scss";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-page">
      {/* WEBSITE NAME */}
      <header className="webName">
        Foodie's Paradise
      </header>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Welcome to <span style={{color: "black"}}>Foodie's Paradise</span></h1>
          <p>
            A place where flavors meet imagination. Taste the difference with
            our hand-crafted dishes and warm hospitality.
          </p>
          <Link to="/menu">
            <button className="primary-btn">View Menu</button>
          </Link>
        </div>
        <div className="hero-img">
          <img src="/img/heroImg.jpeg" alt="Hero Dish" />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about">
        <div className="about-inner">
          <h2>About Us</h2>
          <p>
            We started as a small food cart and have grown into a full-fledged
            restaurant loved by thousands. Our mission is simple: serve food
            that makes people happy.
          </p>
          <p>
            From breakfast to dinner, every plate is prepared with love and the
            freshest ingredients available.
          </p>
          <Link to="/about"><button className="secondary-btn">Learn More</button></Link>
        </div>
      </section>

      {/* SPECIALS SECTION */}
      <section className="specials">
        <h2>Our Specials</h2>
        <div className="specials-grid">
          <div className="special-card">
            <div className="special-img">
              <img src="/img/tikka.jpeg" alt="Spicy Chicken Tikka" />
            </div>
            <h3>Spicy Chicken Tikka</h3>
            <p>
              Tender chicken pieces marinated overnight in aromatic spices,
              grilled to perfection for a smoky, flavorful bite.
            </p>
            <p className="price">Rs. 1399 /.</p>
          </div>

          <div className="special-card">
            <div className="special-img">
              <img src="/img/biryani.jpeg" alt="Royal Mughlai Biryani" />
            </div>
            <h3>Royal Mughlai Biryani</h3>
            <p>
              Long-grain basmati rice layered with juicy meat, saffron, and
              rich Mughlai spices for a royal dining experience.
            </p>
                <p className="price">Rs. 999 /.</p>
          </div>

          <div className="special-card">
            <div className="special-img">
              <img src="/img/pasta.jpeg" alt="Creamy Alfredo Pasta" />
            </div>
            <h3>Creamy Alfredo Pasta</h3>
            <p>
              Silky smooth pasta tossed in a rich, creamy Alfredo sauce,
              topped with parmesan and fresh herbs.
            </p>
                <p className="price">Rs. 1149 /.</p>
          </div>
        </div>
      </section>

      {/* CHEF SECTION */}
      <section className="chef">
        <div className="chef-text">
          <h2>Meet Our Chef</h2>
          <p>
            Our chef has spent decades perfecting recipes that balance taste,
            texture, and presentation. Every dish is a masterpiece.
          </p>
          <p>
            “Food is not just what we eat, it’s an experience we cherish.”
          </p>
        </div>
        <div className="chef-img">
          <img src="/img/chefPic.jpeg" alt="Chef" />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial-card">
            <p>
              “The best dining experience I've had in years. Everything was
              perfect.”
            </p>
            <span>- John D.</span>
          </div>
          <div className="testimonial-card">
            <p>
              “Incredible flavors and friendly staff. Highly recommended.”
            </p>
            <span>- Emily S.</span>
          </div>
          <div className="testimonial-card">
            <p>
              “A must-visit for anyone who loves great food and great vibes.”
            </p>
            <span>- Ahmed K.</span>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta">
        <h2>Ready to Dine With Us?</h2>
        <p>Reserve your table now and enjoy an unforgettable culinary journey.</p>
       <Link to="/contact"><button className="primary-btn">Book a Table</button></Link>
      </section>
    </div>
  );
};

export default Home;
