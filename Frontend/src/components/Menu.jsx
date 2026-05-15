import React, { useState } from "react";
import { data } from "../restApi.json";

const Menu = () => {
  const [showMenu, setShowMenu] = useState(false);

  return (
    <section className="menu" id="menu">
      <div className="container">

        <div className="heading_section">
          <h1 className="heading">POPULAR DISHES</h1>

          <p>
            Explore our delicious food menu with tasty dishes made by expert chefs.
          </p>
        </div>

        {/* Dropdown Button */}
        <div className="dropdown_container">
          <button
            className="menu_btn"
            onClick={() => setShowMenu(!showMenu)}
          >
            {showMenu ? "Close Menu ▲" : "Open Menu ▼"}
          </button>
        </div>

        {/* Menu Items */}
        {showMenu && (
          <div className="dishes_container">
            {data[0].dishes.map((element) => (
              <div className="card" key={element.id}>
                <img src={element.image} alt={element.title} />

                <div className="card_content">
                  <h3>{element.title}</h3>

                  <p>{element.category}</p>

                  <button className="order_btn">
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;