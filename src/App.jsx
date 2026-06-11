import { useState } from "react";
import PLANTS from "./data";
import PlantList from "./PlantList";

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (plant) => {
    const itemExists = cart.find((item) => item.id === plant.id);
    
    if(itemExists) {
      setCart (
        cart.map((item) => item.id === plant.id ? {...item, quantity: item.quantity + 1} : item,
        )
      )
    } else {
      const newItem = {
        ...plant,
        quantity: 1
      }
      setCart([...cart,newItem])
    }
  }

  

  return (
    <main className="app">
      <h1>Proper Plants</h1>
      <PlantList plants={PLANTS} addToCart={addToCart}/>
      <section>
        <h2>Cart</h2>
        <p>Items in cart: {cart.length}</p>
       


      </section>
    </main>

  )
  };



  

