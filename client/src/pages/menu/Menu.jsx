import React from "react";
import { Link } from "react-router-dom";
import "./menu.scss";

const Menu = () => {
  const menuItems = [
    { id: 1, name: "Grilled Chicken Steak", price: "Rs 850", desc: "Juicy chicken steak served with creamy mashed potatoes.", img: "/img/item1.jpeg" },
    { id: 2, name: "Beef Seekh Kebab", price: "Rs 600", desc: "Tender minced beef skewers infused with traditional spices.", img: "/img/item2.jpeg" },
    { id: 3, name: "Paneer Tikka Masala", price: "Rs 750", desc: "Soft paneer cubes in rich, spicy tomato gravy.", img: "/img/item3.jpeg" },
    { id: 4, name: "Royal Chicken Biryani", price: "Rs 500", desc: "Fragrant basmati rice layered with succulent chicken.", img: "/img/item4.jpeg" },
    { id: 5, name: "Creamy Alfredo Pasta", price: "Rs 650", desc: "Pasta tossed in velvety white sauce with parmesan.", img: "/img/item5.jpeg" },
    { id: 6, name: "Mutton Karahi", price: "Rs 950", desc: "Slow-cooked mutton in a spicy tomato and ginger sauce.", img: "/img/item6.jpeg" },
    { id: 7, name: "Crispy Fried Fish", price: "Rs 800", desc: "Golden fried fish served with tangy tartar sauce.", img: "/img/item7.jpeg" },
    { id: 8, name: "Vegetable Chow Mein", price: "Rs 450", desc: "Stir-fried noodles with fresh seasonal vegetables.", img: "/img/item8.jpeg" },
    { id: 9, name: "Chicken Tikka Pizza", price: "Rs 700", desc: "Cheesy pizza topped with spicy chicken tikka chunks.", img: "/img/item9.jpeg" },
    { id: 10, name: "Chocolate Lava Cake", price: "Rs 400", desc: "Rich chocolate cake with gooey molten center.", img: "/img/item10.jpeg" },
    { id: 11, name: "Fresh Mango Smoothie", price: "Rs 300", desc: "Seasonal mangoes blended with creamy yogurt.", img: "/img/item11.jpeg" },
    { id: 12, name: "Masala Chai", price: "Rs 100", desc: "Strong tea brewed with spices for a refreshing taste.", img: "/img/item12.jpeg" },
  ];

  return (
    <>
    <Link to="/"><div className="webName"> Foodie's Paradise </div></Link>

    <div className="menu-page">
      <h1>Our Menu</h1>
      <p className="menu-intro">
        Explore our wide range of delicious dishes, freshly prepared to
        satisfy every craving.
      </p>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card">
            <div className="menu-img">
              <img src={item.img} alt={item.name} />
            </div>
            <h3>{item.name}</h3>
            <p className="menu-desc">{item.desc}</p>
            <span className="menu-price">{item.price}</span>
          </div>
        ))}
      </div>

      <div className="back-btn-container">
        <Link to="/" className="back-btn">← Back to Home</Link>
      </div>
    </div>
    </>
  );
};

export default Menu;
