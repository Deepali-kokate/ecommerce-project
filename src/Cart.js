import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Cart() {

  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = () => {
    axios.get("http://localhost:8100/cart")
      .then(res => setCartItems(res.data));
  };

  // ❌ Remove item
  const removeFromCart = (id) => {
    axios.delete(`http://localhost:8100/cart/${id}`)
      .then(() => fetchCart());
  };

  // ➕➖ Update quantity
  const updateQuantity = (item, change) => {
    const newQty = item.quantity + change;

    if (newQty < 1) return;

    axios.put(`http://localhost:8100/cart/${item.id}`, {
      ...item,
      quantity: newQty
    }).then(() => fetchCart());
  };

  // 💰 Total
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div style={{ background: "#f1f3f6", minHeight: "100vh", padding: "20px" }}>

      <h2 style={{ marginBottom: "20px" }}>🛒 My Cart</h2>

      {cartItems.length === 0 ? (
        <h3>Your cart is empty</h3>
      ) : (

        <div style={{ display: "flex", gap: "20px" }}>

          {/* 🛍 LEFT SIDE */}
          <div style={{ flex: 3 }}>

            {cartItems.map(item => (

              <div key={item.id} style={{
                background: "white",
                padding: "15px",
                marginBottom: "15px",
                display: "flex",
                gap: "20px",
                borderRadius: "8px"
              }}>

                {/* 🖼 IMAGE */}
                <img
                  src={item.image_url}
                  alt=""
                  style={{ width: "120px", height: "120px", objectFit: "contain" }}
                />

                {/* 📦 DETAILS */}
                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>
                  <p style={{ fontWeight: "bold" }}>₹{item.price}</p>

                  {/* ➕➖ QUANTITY */}
                  <div style={{ marginTop: "10px" }}>
                    <button onClick={() => updateQuantity(item, -1)}>-</button>

                    <span style={{ margin: "0 10px" }}>
                      {item.quantity}
                    </span>

                    <button onClick={() => updateQuantity(item, 1)}>+</button>
                  </div>

                  {/* ❌ REMOVE */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      marginTop: "10px",
                      background: "none",
                      border: "none",
                      color: "red",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>
                </div>

              </div>

            ))}

          </div>

          {/* 💰 RIGHT SIDE (PRICE BOX) */}
          <div style={{
            flex: 1,
            background: "white",
            padding: "20px",
            height: "fit-content",
            borderRadius: "8px"
          }}>
            <h3>Price Details</h3>

            <hr />

            <p>Total Items: {cartItems.length}</p>
            <h2>Total: ₹{totalPrice}</h2>

            <button style={{
              width: "100%",
              marginTop: "20px",
              padding: "10px",
              background: "#fb641b",
              color: "white",
              border: "none",
              cursor: "pointer"
            }}>
              Place Order
            </button>

          </div>

        </div>

      )}

    </div>
  );
}

export default Cart;