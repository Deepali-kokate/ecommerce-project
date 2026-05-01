import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./Home";
import AddProduct from "./AddProduct";
import Product from "./Product";
import Cart from "./Cart";
import Login from "./Login";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  if (!loggedIn) {
    return <Login setLoggedIn={setLoggedIn} />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home setLoggedIn={setLoggedIn} />} />
        <Route path="/add" element={<AddProduct />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App;