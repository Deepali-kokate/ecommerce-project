import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Home({ setLoggedIn }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:8100/products")
      .then(res => setProducts(res.data || []))
      .catch(() => console.log("Error fetching products"));
  }, []);

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return products.filter(p => {
      const name = (p.name || "").toLowerCase();
      const cat = (p.category || "").toLowerCase();

      return (
        (name.includes(s) || cat.includes(s)) &&
        (category === "All" || cat === category.toLowerCase())
      );
    });
  }, [products, search, category]);

  const addToCart = (p) => {
    axios.post("http://localhost:8100/cart", {
      productId: p.id,
      quantity: 1,
      name: p.name,
      price: p.price
    }).then(() => alert("Added to cart"));
  };

  const categories = ["All", "Electronics", "Appliances", "Kids Wear", "Grocery", "Fashion"];

  return (
    <div style={{ background: "#f1f3f6", minHeight: "100vh" }}>

      {/* HEADER */}
      <div style={{
        background: "#131921",
        padding: "15px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <h2 style={{ color: "#ff9900" }}>MyShop</h2>

        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCategory("All");
          }}
          style={{
            width: "40%",
            padding: "8px",
            borderRadius: "5px"
          }}
        />

        <div>
          <button onClick={() => navigate("/add")} style={btn}>Add</button>
          <button onClick={() => navigate("/cart")} style={btn}>Cart</button>
          <button onClick={() => setLoggedIn(false)} style={btn}>Logout</button>
        </div>
      </div>

      {/* CATEGORY FILTER */}
      <div style={{
        display: "flex",
        gap: "10px",
        padding: "10px 20px",
        background: "white"
      }}>
        {categories.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            style={{
              padding: "6px 12px",
              borderRadius: "20px",
              border: "1px solid #ccc",
              background: category === c ? "#fb641b" : "white",
              color: category === c ? "white" : "black",
              cursor: "pointer"
            }}
          >
            {c}
          </button>
        ))}
      </div>

      {/* TOP PRODUCTS */}
      <ProductGrid items={filtered.slice(0, 6)} navigate={navigate} addToCart={addToCart} />

      {/* BANNER */}
      <div style={{ padding: "0 20px" }}>
        <BannerSlider />
      </div>

      {/* MORE PRODUCTS */}
      <ProductGrid items={filtered.slice(6)} navigate={navigate} addToCart={addToCart} />

    </div>
  );
}

export default Home;



// ✅ PRODUCT GRID
function ProductGrid({ items, navigate, addToCart }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fill, minmax(220px,1fr))",
      gap: "20px",
      padding: "20px"
    }}>
      {items.map(p => (
        <ProductCard key={p.id} p={p} navigate={navigate} addToCart={addToCart} />
      ))}
    </div>
  );
}


// ✅ PRODUCT CARD (DYNAMIC DISCOUNT)
function ProductCard({ p, navigate, addToCart }) {

  const discount =Number(p.discount) || 0;
  const discountedPrice = Math.round(p.price - (p.price * discount / 100));

  return (
    <div
      onClick={() => navigate(`/product/${p.id}`)}
      style={{
        position: "relative",
        background: "white",
        padding: "12px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        cursor: "pointer",
        transition: "0.3s"
      }}
      onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
      onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
    >

      {/* DISCOUNT BADGE */}
      {discount > 0 && (
        <div style={{
          position: "absolute",
          top: "10px",
          left: "10px",
          background: "green",
          color: "white",
          padding: "4px 8px",
          fontSize: "12px",
          borderRadius: "5px"
        }}>
          {discount}% OFF
        </div>
      )}

      {/* IMAGE */}
      <img
        src={p.image_url || "https://via.placeholder.com/200"}
        alt={p.name}
        style={{
          width: "100%",
          height: "180px",
          objectFit: "cover",
          borderRadius: "8px"
        }}
        onError={(e) => {
          e.currentTarget.src = "https://via.placeholder.com/200";
        }}
      />

      {/* NAME */}
      <h4>{p.name}</h4>

      {/* PRICE */}
      <div>
        <span style={{ fontWeight: "bold" }}>
          ₹{discount > 0 ? discountedPrice : p.price}
        </span>

        {discount > 0 && (
          <span style={{
            textDecoration: "line-through",
            marginLeft: "10px",
            color: "gray"
          }}>
            ₹{p.price}
          </span>
        )}
      </div>

      {/* BUTTON */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          addToCart(p);
        }}
        style={{
          width: "100%",
          padding: "8px",
          background: "#fb641b",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginTop: "8px"
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}


// ✅ BANNER SLIDER
function BannerSlider() {
  const images = [
    "https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg",
    "https://images.pexels.com/photos/5632398/pexels-photo-5632398.jpeg",
    "https://images.pexels.com/photos/5650026/pexels-photo-5650026.jpeg"
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{
      position: "relative",
      height: "300px",
      borderRadius: "10px",
      overflow: "hidden"
    }}>
      <img
        src={images[index]}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />

      {/* TEXT OVERLAY */}
      <div style={{
        position: "absolute",
        top: "30%",
        left: "50px",
        color: "white"
      }}>
        <h1>Big Sale</h1>
        <h2>Up to 50% OFF</h2>
      </div>
    </div>
  );
}


// ✅ BUTTON STYLE
const btn = {
  marginLeft: "10px",
  padding: "6px 12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer"
};