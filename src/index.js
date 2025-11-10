import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';

function App() {
  return (
      <div className="container">
        <Header />
        <Menu />

        <ALLpizza />
        <Footer />
      </div>
  );
}

function Header() {
  return <h1 style={{ fontFamily: "Arial, sans-serif", color: "red", fontSize: "48px", textTransform: 'uppercase', textAlign: 'center' }}>Sorfina's Pizza Co.</h1>;
  
}

function ALLpizza () {
  return (
    <div className="container">
      <div style={{display: "flex", justifyContent: "center", gap: "20px"}}>
        <div>
          <img 
          src="pizza.jpg" 
          alt="Cheese Pizza"
          style={{ width: "300px", borderRadius: "5px" }}
          />
          
          <h3>Cheesy Pizza</h3>
          <p>Ingredients: Tomato, mozzarella and ricotta cheese</p>
          <p><b>Price: $10</b></p>
        </div>

        <div>
          <img 
          src="pepperoni.jpg" 
          alt="Cheese Pizza"
          style={{ width: "300px", height: "300px", borderRadius: "5px" }}
          />
          <h3>Pepperoni Pizza</h3>
          <p>Ingredients: Tomato sauce, mozzarella and pepperoni</p>
          <p><b>Price: $10</b></p>
        </div>
      </div>
    </div>
  );
}


function Menu(){
  return ( 
    <div className= "menu">
      <h2>Our Menu</h2>
    </div>
    );
}


function Footer() {
  const hour = new Date().getHours(); 
  const isOpen = hour >= 10 && hour < 22;

  return (
    <footer>
      {isOpen ? "We’re currently open" : "Sorry we’re closed"}
    </footer>
  );
}


// function ProfileCard(props) {
//   return (
//     <>
//       <h1>{props.name}</h1>
//       <h2>{props.age}</h2>
//     </>
//   );
// }

// destructuring 
// props -> JS object == {name, age}
// function ProfileCard({name, age})
//       <h1>{name}</h1>
//       <h2>{age}</h2>

// function App() {
//   // App is parent, ProfileCard is child
//   // pass data (props) from App to ProfileCard
//   // name and age are props
//   return <ProfileCard name="Mark" age={20} />;
// }



// Step 2: Render the App component on screen
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);