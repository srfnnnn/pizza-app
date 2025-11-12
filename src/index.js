import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import './index.css';

function App() {

  const [cart, setCart] = useState({});
  const [showCart, setShowCart] = useState(false);

  const addToCart = (pizza) => {
    setCart((prevCart) => ({
      ...prevCart,
      [pizza.name]: {
        ...pizza,
        quantity: (prevCart[pizza.name]?.quantity || 0) + 1,
      },
    }));
  };

  const totalItems = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
      <div className="container">
        <Header />

        <div className="cart-icon" onClick={() => setShowCart(!showCart)}>
          <span className="cart-count">{totalItems}</span>
          <img src="cart.png" alt="Cart" className="cart-image" />
        </div>

        <PizzaData
        title="Our Menu"
        subtitle="Try our top flavours"
        pizzas={pizzaList}
        addToCart={addToCart}
        cart={cart}
        />
        <br />

        <PizzaData
        title="New Specials"
        subtitle="Thin crust pizza"
        pizzas={thinpizza}
        addToCart={addToCart}
        cart={cart}
        />
        <br />
        

        <SidesData
        title="Sides"
        subtitle="Desserts & Sides"
        desserts={sides}
        
        />

        <Footer />

        {showCart && <Cart cart={cart} />}

      </div>
  );
}

function Header({totalItems, onCartClick}) {
  return (
    <div className="header">
        <h1>Sorfina's pizza co.</h1>

        <div className="cart-icon" onClick={onCartClick}>
          <span>{totalItems}</span>
        </div>
    </div>
  );
}

function ALLpizza ({name, price, image, description, addToCart, cart}) {
  const quantity = cart[name]?.quantity || 0;

  return (
    <div className="pizza-card-container">
        <img src={image} alt={name} className="pizza-image"/>

          <div className="card-background">
            <div className="details-content">
                <h3 className="pizza-name">{name}</h3>
                <p className="pizza-description">{description}</p>
                <p className="pizza-price">${price}</p>

                <button className="add-btn" onClick={() => addToCart({ name, price, image})}>
                  +
                </button>

                {quantity > 0 && <p className="pizza-qty">Quantity: {quantity}</p>}
            </div>

          </div>
    </div>
  );
}

// 

function PizzaData({ title, subtitle, pizzas, addToCart, cart }) {
  return (
    <section style={{ margin: "60px 0" }}>
      <div className="menu">
        <h2>{title}</h2>
        <h1>{subtitle}</h1>
      </div>  

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "50px" }}>
      {pizzas.map((pizza, index) => (
        <ALLpizza
          key={index}
          image={pizza.image}
          name={pizza.name}
          description={pizza.description}
          price={pizza.price}
          addToCart={addToCart}
          cart={cart}
        />
      ))}
    </div>


    </section>
    
  );
}

function Cart({cart}) {
  const items = Object.values(cart);

  return (
    <div className="cart">
      <h3>Your Cart</h3>
      {items.length === 0 ? (
        <p>No items selected</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item.name} x {item.quantity} (${item.price * item.quantity})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const pizzaList = [
  {
    name: "Chessy Pizza",
    description: "Ingredients: Tomato, mozzarella and ricotta cheese",
    price: "10",
    image: "chessy.jpg"
  },
  {
    name: "Pepperoni Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and pepperoni",
    price: "12",
    image: "pepperoni.jpg"
  },
  {
    name: "Hawaiian Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and pineapple",
    price: "15",
    image: "hawaiian.jpg"
  },
  {
    name: "Olives Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and olives",
    price: "14",
    image: "olive.jpg"
  },
  {
    name: "Chicken Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and chicken",
    price: "11",
    image: "chicken.jpg"
  },
  {
    name: "Mushroom Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and chicken",
    price: "11",
    image: "mushroom.jpg"
  },
  {
    name: "Margherita Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and chicken",
    price: "11",
    image: "margherita.jpg"
  },
  {
    name: "Seafood Pizza",
    description: "Ingredients: Tomato sauce, mozzarella and chicken",
    price: "11",
    image: "seafood.jpg"
  }
];

const thinpizza = [
  {
    name: "Our Menu",
    description: "Authentic Italian Pizza",
    price: "24",
    image: "thinchessy.jpg"
  }, 
  {
    name: "Chef's Specials",
    description: "Try our exclusive recipes",
    price: "34",
    image: "thinchicken.png"
  },
  {
    name: "Chef's Specials",
    description: "Try our exclusive recipes",
    price: "34",
    image: "thinbbq.jpg"
  }
]


function Sides ({name, price, image, description}) {
  return (
    <div className="dessert-card-container">
        <img src={image} alt={name} className="dessert-image"/>

          <div className="dessert-background">
            <div className="dessert-content">
                <h3 className="dessert-name">{name}</h3>
                <p className="dessert-description">{description}</p>
                <p className="dessert-price">${price}</p>
            </div>

          </div>
    </div>
  );
}

function SidesData ({ title, subtitle, desserts }) {
  return (
    <section style={{ margin: "60px 0" }}>
      <div className="menu">
        <h2>{title}</h2>
        <h1>{subtitle}</h1>
      </div>  

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "50px" }}>
      {desserts.map((side, index) => (
        <Sides
          key={index}
          image={side.image}
          name={side.name}
          description={side.description}
          price={side.price}
        />
      ))}
    </div>
    </section>
    
  );
}

const sides = [
  {
    name: "Strawberry nutty",
    description: "Strawberry, Nutella, Mashmellow",
    price: "11.50",
    image: "nutella.jpg"
  }, 
  {
    name: "Chessy sticks",
    description: "Cheese sticks coated with breadcrumbs. 5 pieces",
    price: "8.50",
    image: "sticks.jpg"
  },
  {
    name: "Honey chicken wings",
    description: "8 pieces",
    price: "10",
    image: "wings.jpg"
  }
]



function Footer() {
  const hour = new Date().getHours(); 
  const isOpen = hour >= 10 && hour < 22;

  return (
    <footer className="footer">
      {isOpen ? "We’re currently open" : "Sorry we’re closed"}
    </footer>
  );
}






const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);