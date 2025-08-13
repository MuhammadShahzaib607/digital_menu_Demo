import React from "react";
import "./about.scss";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about-page">
      {/* SITE NAME BAR */}
     <Link to="/"><header className="webName">Foodie's Paradise</header></Link>

      {/* HERO / INTRO */}
      <section className="about-hero">
        <div className="about-hero__text">
          <h1>About Foodie's Paradise</h1>
          <p>
            Welcome to Foodie's Paradise — where passion for food meets a warm,
            memorable dining experience. We believe every plate tells a story:
            of ingredients, of people, and of the craft behind each bite.
          </p>
          <p>
            Over the years, we’ve grown from a humble kitchen into a bustling
            destination for families, friends, and food-lovers. This page is a
            glimpse into our journey, our values, and what makes us, us.
          </p>
        </div>
        <div className="about-hero__badge">
          <div className="badge">
            <span className="badge__big">Since</span>
            <span className="badge__year">2016</span>
            <span className="badge__small">Karachi, PK</span>
          </div>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="story">
        <h2>Our Story</h2>
        <div className="story__grid">
          <div className="story__card">
            <h3>The Humble Start</h3>
            <p>
              We began as a small food cart parked near a lively neighborhood
              market. With a tiny menu and big dreams, we focused on flavor,
              consistency, and heartfelt hospitality.
            </p>
            <p>
              Word spread quickly. People lined up for our spice-kissed meals,
              and our makeshift counter turned into a local favorite.
            </p>
          </div>
          <div className="story__card">
            <h3>Growing With You</h3>
            <p>
              As our guests returned with friends and family, we expanded. We
              added new recipes, experimented with seasonal produce, and built a
              team that cared deeply about quality.
            </p>
            <p>
              What started as a cart evolved into a cozy dining space — and
              eventually into Foodie’s Paradise as you know it today.
            </p>
          </div>
          <div className="story__card">
            <h3>Today & Beyond</h3>
            <p>
              Today, our kitchen buzzes with creativity. Our team blends
              tradition and modern technique to bring comfort, joy, and a touch
              of surprise to every plate.
            </p>
            <p>
              We’re excited about the journey ahead — serving more guests,
              nurturing our team, and giving back to our community.
            </p>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="timeline">
        <h2>Milestones</h2>
        <div className="timeline__wrap">
          <div className="timeline__item">
            <div className="dot" />
            <div className="content">
              <h4>2016 — The Food Cart</h4>
              <p>
                Our founders launched a small cart with three signature dishes
                and a big promise: honest flavors, always.
              </p>
            </div>
          </div>
          <div className="timeline__item">
            <div className="dot" />
            <div className="content">
              <h4>2018 — First Dining Space</h4>
              <p>
                We opened doors to our first intimate space. The menu grew,
                guests multiplied, and so did our smiles.
              </p>
            </div>
          </div>
          <div className="timeline__item">
            <div className="dot" />
            <div className="content">
              <h4>2020 — Community Kitchen</h4>
              <p>
                During challenging times, we supported the community with
                meals-for-all days and partnerships with local groups.
              </p>
            </div>
          </div>
          <div className="timeline__item">
            <div className="dot" />
            <div className="content">
              <h4>2023 — Menu Refresh</h4>
              <p>
                Introducing new seasonal specials, lighter options, and
                chef-curated tasting plates helped us delight even more guests.
              </p>
            </div>
          </div>
          <div className="timeline__item">
            <div className="dot" />
            <div className="content">
              <h4>2025 — Today</h4>
              <p>
                We stand proud as a neighborhood favorite — rooted in craft,
                kindness, and a relentless pursuit of flavor.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="values">
        <h2>What We Stand For</h2>
        <div className="values__grid">
          <div className="values__card">
            <h3>Honest Ingredients</h3>
            <p>
              We source fresh, quality produce and spices. Our kitchen
              prioritizes authenticity and transparency — nothing unnecessary,
              everything purposeful.
            </p>
          </div>
          <div className="values__card">
            <h3>Craft & Consistency</h3>
            <p>
              Technique matters. From marination to plating, our team is trained
              to treat every step as an essential part of your experience.
            </p>
          </div>
          <div className="values__card">
            <h3>Warm Hospitality</h3>
            <p>
              Food tastes better when you feel welcome. Our team strives to
              create a space that’s friendly, comfortable, and genuine.
            </p>
          </div>
          <div className="values__card">
            <h3>Community First</h3>
            <p>
              We’re grateful to the community that built us. We host local
              collaborations, support small vendors, and engage in food drives.
            </p>
          </div>
        </div>
      </section>

      {/* KITCHEN PHILOSOPHY */}
      <section className="philosophy">
        <h2>Kitchen Philosophy</h2>
        <div className="philosophy__blocks">
          <div className="block">
            <h4>Balance</h4>
            <p>
              Great dishes balance flavor, texture, and temperature. We strive
              for harmony on every plate.
            </p>
          </div>
          <div className="block">
            <h4>Technique</h4>
            <p>
              From slow-cooking to quick sears, the right technique defines the
              character of a dish.
            </p>
          </div>
          <div className="block">
            <h4>Seasonality</h4>
            <p>
              Our specials rotate with the seasons, celebrating what’s fresh and
              flavorful right now.
            </p>
          </div>
          <div className="block">
            <h4>Simplicity</h4>
            <p>
              We don’t overcomplicate good food. When ingredients shine, we let
              them.
            </p>
          </div>
        </div>
      </section>

      {/* TEAM SNAPSHOT */}
      <section className="team">
        <h2>Meet the Team</h2>
        <div className="team__grid">
          <div className="member">
            <div className="avatar placeholder">
                <img src="/img/headChef.jpeg" alt="" />
            </div>
            <h4>Head Chef</h4>
            <p>
              Leads the kitchen with precision, training the team and curating
              bold, comforting flavors.
            </p>
          </div>
          <div className="member">
            <div className="avatar placeholder">
                <img src="/img/sousChef.jpeg" alt="" />
            </div>
            <h4>Sous Chef</h4>
            <p>
              Keeps the line flowing smoothly and ensures every plate meets our
              standards.
            </p>
          </div>
          <div className="member">
            <div className="avatar placeholder">
                <img src="/img/opsChef.jpeg" alt="" />
            </div>
            <h4>Operations</h4>
            <p>
              Manages reservations, staffing, and guest comfort so your visit
              feels effortless.
            </p>
          </div>
          <div className="member">
            <div className="avatar placeholder">
                <img src="/img/hostChef.jpeg" alt="" />
            </div>
            <h4>Front of House</h4>
            <p>
              Welcomes you with a smile, understands your preferences, and keeps
              the vibe warm.
            </p>
          </div>
        </div>
      </section>

      {/* SUSTAINABILITY */}
      <section className="sustain">
        <h2>Sustainability & Sourcing</h2>
        <div className="sustain__list">
          <div className="s-item">
            <h4>Local Partners</h4>
            <p>
              Whenever possible, we choose local vendors to support regional
              growers and reduce transport.
            </p>
          </div>
          <div className="s-item">
            <h4>Responsibility</h4>
            <p>
              We track kitchen waste, portion thoughtfully, and continually look
              for ways to minimize our footprint.
            </p>
          </div>
          <div className="s-item">
            <h4>Quality First</h4>
            <p>
              We never compromise on produce quality — it’s the foundation of
              every dish we serve.
            </p>
          </div>
        </div>
      </section>

      {/* SIGNATURES */}
      <section className="signatures">
        <h2>House Signatures</h2>
        <div className="signatures__grid">
          <div className="sig-card">
            <div className="sig-thumb placeholder">
                <img src="/img/tikka.jpeg" alt="" />
                </div>
            <h4>Smoky Char Tikka</h4>
            <p>
              Marinated overnight and flame-kissed for a bold, aromatic finish.
            </p>
          </div>
          <div className="sig-card">
            <div className="sig-thumb placeholder">
                <img src="/img/biryani.jpeg" alt="" />
            </div>
            <h4>Mughlai Biryani</h4>
            <p>
              Saffron-laced, layered with tender meat and fragrant basmati rice.
            </p>
          </div>
          <div className="sig-card">
            <div className="sig-thumb placeholder">
                <img src="/img/pasta.jpeg" alt="" />
            </div>
            <h4>Creamy Alfredo</h4>
            <p>
              A silky, indulgent classic finished with fresh herbs and cheese.
            </p>
          </div>
          <div className="sig-card">
            <div className="sig-thumb placeholder">
                <img src="/img/grillPlatter.jpeg" alt="" />
            </div>
            <h4>Spiced Grill Platter</h4>
            <p>
              A shareable medley of our best marinades, dips, and grills.
            </p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat">
          <div className="num">50K+</div>
          <div className="label">Guests Served</div>
        </div>
        <div className="stat">
          <div className="num">100+</div>
          <div className="label">Menu Creations</div>
        </div>
        <div className="stat">
          <div className="num">9</div>
          <div className="label">Years of Flavor</div>
        </div>
        <div className="stat">
          <div className="num">24</div>
          <div className="label">Team Members</div>
        </div>
      </section>

      {/* FAQ */}
      <section className="faq">
        <h2>Frequently Asked Questions</h2>
        <div className="faq__list">
          <div className="faq__item">
            <h4>Do you take walk-ins?</h4>
            <p>
              Yes, we welcome walk-ins! During busy hours, there might be a
              short wait — thank you for your patience.
            </p>
          </div>
          <div className="faq__item">
            <h4>Do you host events?</h4>
            <p>
              Absolutely. We can help with birthdays, meetups, and office
              dinners. Speak to our team on arrival for details.
            </p>
          </div>
          <div className="faq__item">
            <h4>Any options for specific diets?</h4>
            <p>
              We offer a variety of lighter, vegetarian, and less-spicy options.
              Ask our staff for recommendations.
            </p>
          </div>
          <div className="faq__item">
            <h4>What are your hours?</h4>
            <p>We’re open daily from 12:00 PM — 11:00 PM.</p>
          </div>
        </div>
      </section>

      {/* LOCATION (STATIC TEXT) */}
      <section className="location">
        <h2>Where To Find Us</h2>
        <div className="location__wrap">
          <div className="location__block">
            <h4>Address</h4>
            <p>Shahrah-e-Faisal, Karachi, Pakistan</p>
          </div>
          <div className="location__block">
            <h4>Phone</h4>
            <p>+92 300 1234567</p>
          </div>
          <div className="location__block">
            <h4>Email</h4>
            <p>info@foodiesparadise.com</p>
          </div>
        </div>
      </section>

      {/* CLOSING NOTE */}
      <section className="closing">
        <h2>A Note From Our Kitchen</h2>
        <p>
          Thank you for being part of our story. Every time you choose to dine
          with us, you fuel our passion and help us keep growing. We hope Foodie’s
          Paradise always feels like a place you can return to — for comfort, for
          celebration, and for great food.
        </p>
        <p>
          See you soon at the table.
        </p>
      </section>

      {/* SIMPLE FOOTER BAR FOR ABOUT PAGE CONTINUITY */}
      <footer className="about-footer">
        <p>© {new Date().getFullYear()} Foodie’s Paradise — Karachi, Pakistan</p>
      </footer>
    </div>
  );
};

export default About;
