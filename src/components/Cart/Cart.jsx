import { useState } from "react";
import "./Cart.css";

import { FaPlus } from "react-icons/fa";
import { FaMinus } from "react-icons/fa";

function Cart(props) {
    let [count, updateCount] = useState(1);

    function quantity(action) {
        if (action == "decrease") {
            
            if (count != 0) {
                const newCount = count -1;
                updateCount(newCount);
                props.setQuantity(action, props.cartShoe.price);
                console.log(count)
                if(newCount == 0){
                    props.updateCart(props.cartShoe.id);
                }
            }
        } else {
            updateCount(prev => prev + 1);
            props.setQuantity(action, props.cartShoe.price);
        }
    }
    return (
        <div className="cart">
            <div className="cart-item" style={{
                display: "flex", width: "90%", justifyContent: "space-around", alignItems: "center", background: "lightgrey", padding:
                    "10px", borderRadius: "5px", marginBottom: "10px"
            }}>
                <img src={props.cartShoe.image} alt="" className="img-fluid" style={{ width: "80px", height: "60px", borderRadius: "5px" }} />
                <div className="title">
                    <p style={{ marginBottom: 0 }}>{props.cartShoe.title}</p>
                </div>
                <div className="price">
                    <p style={{ marginBottom: 0 }}>${props.cartShoe.price}</p>
                </div>
                <div className="quantity" style={{ display: "flex", justifyContent: "space-around", width: "150px", alignItems: "center" }}>
                    <button onClick={() => quantity("decrease")} className="counter-btn btn btn-warning" style={{ width: "30px", padding: "5px", margin: "0" }}><FaMinus /></button>
                    <p style={{ marginBottom: 0 }}>{count}</p>
                    <button onClick={() => quantity("increase")} className="counter-btn btn btn-warning" style={{ width: "30px", padding: "5px", margin: "0" }}><FaPlus /></button>
                </div>
            </div>
        </div>
    )
}

export default Cart;