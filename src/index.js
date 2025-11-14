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
        addToCart={addToCart}
        cart={cart}
        />


        <Footer />

        {showCart && <Cart cart={cart} />}

      </div>
  );
}

function Header({totalItems, onCartClick}) {
  return (
    <div className="header">
        <h1>Fah's pizza co.</h1>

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
    name: "Triple Cheese Bliss",
    description: "A gooey, cheesy delight topped with rich mozzarella and creamy ricotta on a classic tomato base.",
    price: "10",
    image: "chessy.jpg"
  },
  {
    name: "Pepperoni Supreme",
    description: "A classic favorite featuring zesty pepperoni slices, melted mozzarella, and savory tomato sauce.",
    price: "12",
    image: "pepperoni.jpg"
  },
  {
    name: "Sunny Ham Classic",
    description: "A sweet and savory classic topped with juicy pineapple and smoky ham for the perfect tropical twist - Tomato sauce, Mozzarella cheese, Pineapple chunkc, Ham slices",
    price: "15",
    image: "hawaiian.jpg"
  },
  {
    name: "Black Olives Classic",
    description: "A flavorful, Mediterranean-style pizza loaded with briny black olives and melty mozzarella for a simple yet bold taste - Tomato suace, Mozarellacheese, Black olives",
    price: "14",
    image: "olive.jpg"
  },
  {
    name: "Golden Grilled Chicken",
    description: "A hearty favorite topped with tender seasoned chicken and rich, melty cheese for a satisfying and flavorful bite - Tomato sauce, Mozarella cheese, Grilled chicken, Onions, Bell peppers",
    price: "11",
    image: "chicken.jpg"
  },
  {
    name: "Mushroom Lovers' Slice",
    description: "A rich and earthy classic topped with sautéed mushrooms and creamy melted cheese - Tomato sauce, Mozarella cheese, Fresh mushroom",
    price: "11",
    image: "mushroom.jpg"
  },
  {
    name: "Classic Italin Margherita",
    description: "A simple Italian favorite featuring fresh basil, rich tomato sauce, and mozzarella for a clean, timeless flavor - Tomato sauce, Fresh mozarella, Basil leaves, Olive oil",
    price: "11",
    image: "margherita.jpg"
  },
  {
    name: "Marine Delight",
    description: "A coastal delight loaded with succulent seafood and herbs for a fresh ocean-inspired taste - White garlic sauce, Mozarella cheese, Shrimps, Clams, Garlic",
    price: "11",
    image: "seafood.jpg"
  }
];

const thinpizza = [
  {
    name: "Cheese Crisp Delight",
    description: "A crispy thin base covered with an extra layer of gooey, stretchy cheese for pure cheesy satisfaction.",
    price: "20",
    image: "thinchessy.jpg"
  }, 
  {
    name: "Crispy Chicken Classic",
    description: "A light and crispy crust topped with tender chicken and melty cheese for a flavorful, satisfying bite.",
    price: "20",
    image: "thinchicken.png"
  },
  {
    name: "Smoky Crispy BBQ",
    description: "A smoky and sweet favorite with BBQ sauce, juicy chicken, and a crisp thin crust.",
    price: "22",
    image: "thinbbq.jpg"
  }
]


function Sides ({name, price, image, description, addToCart, cart}) {
  const quantity = cart[name]?.quantity || 0;

  return (
    <div className="dessert-card-container">
        <img src={image} alt={name} className="dessert-image"/>

        <div className="dessert-background">
          <div className="dessert-content">
              <h3 className="dessert-name">{name}</h3>
              <p className="dessert-description">{description}</p>
              <p className="dessert-price">${price}</p>

              {/* ADD BUTTON */}
              <button className="add-btn" onClick={() => addToCart({ name, price, image })}>
                +
              </button>

              {/* SHOW QUANTITY LIKE PIZZA */}
              {quantity > 0 && <p className="dessert-qty">Quantity: {quantity}</p>}
          </div>
        </div>
    </div>
  );
}


function SidesData ({ title, subtitle, desserts, addToCart, cart }) {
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
          addToCart={addToCart}
          cart={cart}
        />
      ))}
    </div>
    </section>
  );
}


const sides = [
  {
    name: "Strawberry nutty",
    description: "Fresh strawberries layered with creamy Nutella and topped with fluffy marshmallows for a sweet indulgence.",
    price: "11.50",
    image: "nutella.jpg"
  }, 
  {
    name: "Chessy sticks",
    description: "Golden, crispy cheese sticks coated in a crunchy breadcrumb crust. Served in a set of 5 for the perfect snack.",
    price: "8.50",
    image: "sticks.jpg"
  },
  {
    name: "Honey chicken wings",
    description: "Juicy chicken wings glazed with sweet and savory honey sauce. 8 pieces of finger-licking goodness.",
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