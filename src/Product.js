import { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:8100/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "40px", display: "flex", gap: "40px" }}>

      <img
        src={product.image_url}
        style={{ width: "350px", borderRadius: "10px" }}
      />

      <div>
        <button onClick={() => navigate("/")}>⬅️ Back</button>

        <h2>{product.name}</h2>
        <h3 style={{ color: "green" }}>₹{product.price}</h3>
        <p>{product.description}</p>

        <button style={{
          padding: "10px 20px",
          background: "#ff6b00",
          color: "white",
          border: "none",
          borderRadius: "6px"
        }}>
          Add to Cart
        </button>
      </div>

    </div>
  );
}

export default Product;