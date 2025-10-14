import './App.css';
import ShowCard from './components/Shoe-Card/ShowCard';

import shoeData from '../src/data';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Cart from './components/Cart/Cart';
import { useState } from 'react';
import { MdPreview } from 'react-icons/md';

function App() {
  let [cartItems, updateCart] = useState([]);
  let [cartTotal , updateCartTotal] = useState(0);

  function addToCart(shoe){
    updateCart(prevItems=> {
      const exist = prevItems.some((item)=> item.id == shoe.id);
      if(!exist){
        updateCartTotal(prev=> prev + Number(shoe.price));
        return [...prevItems, shoe];
      }
      return prevItems;
    })
  }

  function updateCartItems(id){
    const updatedCart = cartItems.filter(item => item.id != id);
    updateCart(updatedCart);
  }

  function updateQuantity(action, value){
    if(action == "decrease"){
      updateCartTotal(prev=> prev - Number(value));
    }else{
      updateCartTotal(prev=> prev + Number(value));
    }
  }

  return (
    <div className="App container-fluid" style={{background: "beige"}}>
        <div className="row">
          <div className="col-6 col-sm-12 col-md-6 avail-shoe">
            <div className="heading">
              <h1>Available Shoes</h1>
            </div>
            {
              shoeData.map((item)=>(
                <ShowCard shoe={item} key={item.id} addShoe = {addToCart}/>
              ))
            }
          </div>
          <div className="col-6 col-sm-12 col-md-6">
            <h1>Cart</h1>
            <div className="heading" style={{margin: "20px"}}>
              {
                cartItems.length ==0 ?<h1>Your Cart is Empty</h1> : cartItems.map(item=>(
                  <Cart cartShoe = {item} key ={item.id} setQuantity={updateQuantity} updateCart={updateCartItems}/>
                ))
              }
              <h2>Total : $ {cartTotal.toFixed(2)}</h2>
            </div>
          </div>
      </div>
    </div>
  );
}

export default App;
