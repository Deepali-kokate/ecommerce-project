import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProduct() {
  const navigate = useNavigate();

  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    image_url: "",
    category: ""
  });

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || user.email !== "deepali@gmail.com") {
      alert("Access Denied");
      navigate("/");
    }
  }, []);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post("http://localhost:8100/products", product)
      .then(() => {
        alert("Product Added");
        navigate("/");
      });
  };

  return (
    <div style={container}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Add Product</h2>

        <input name="name" placeholder="Name" onChange={handleChange} style={inputStyle} />
        <input name="description" placeholder="Description" onChange={handleChange} style={inputStyle} />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} style={inputStyle} />
        <input name="image_url" placeholder="Image URL" onChange={handleChange} style={inputStyle} />

        <select name="category" onChange={handleChange} style={inputStyle}>
          <option>Select Category</option>
          <option>Electronics</option>
          <option>Appliances</option>
          <option>Kids Wear</option>
          <option>Grocery</option>
          <option>Fashion</option>
        </select>

        <button style={submitBtn}>Add Product</button>
      </form>
    </div>
  );
}

const container = {
  background: "#f1f3f6",
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const formStyle = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  width: "400px",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const submitBtn = {
  marginTop: "15px",
  width: "100%",
  padding: "12px",
  background: "#ff6b00",
  color: "white",
  border: "none",
  borderRadius: "6px"
};

export default AddProduct;