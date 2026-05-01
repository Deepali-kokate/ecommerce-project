import { useState } from "react";
import axios from "axios";

function Login({ setLoggedIn }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const [isRegister, setIsRegister] = useState(false);

  // 🔐 LOGIN
  const handleLogin = () => {
    axios.post("http://localhost:8100/users/login", {
      email,
      password
    })
    .then(res=> {
      localStorage.setItem("user",JSON.stringify(res.data));
      alert("Login Successful");
      setLoggedIn(true);
    })
    .catch(() => alert("Invalid Credentials"));
  };

  // 🆕 REGISTER
  const handleRegister = () => {
    axios.post("http://localhost:8100/users/register", {
      name,
      email,
      password
    })
    .then(() => {
      alert("Registered Successfully");
      setIsRegister(false);
    })
    .catch(() => alert("Registration Failed"));
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "#f1f3f6"
    }}>

      <div style={{
        width: "800px",
        height: "500px",
        display: "flex",
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        borderRadius: "10px",
        overflow: "hidden"
      }}>

        {/* 🔵 LEFT SIDE */}
        <div style={{
          width: "40%",
          background: "#2874f0",
          color: "white",
          padding: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center"
        }}>
          <h2>Welcome to MyShop</h2>
          <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
            Get access to your Orders, Wishlist and Recommendations.
          </p>
        </div>

        {/* ⚪ RIGHT SIDE */}
        <div style={{
          width: "60%",
          background: "white",
          padding: "40px"
        }}>

          <h2>{isRegister ? "Register" : "Login"}</h2>

          {/* 👤 NAME (only for register) */}
          {isRegister && (
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "15px",
                border: "1px solid #ccc",
                borderRadius: "5px"
              }}
            />
          )}

          {/* 📧 EMAIL */}
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />

          {/* 🔑 PASSWORD */}
          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              border: "1px solid #ccc",
              borderRadius: "5px"
            }}
          />

          {/* 🔘 BUTTON */}
          <button
            onClick={isRegister ? handleRegister : handleLogin}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "25px",
              background: "#fb641b",
              color: "white",
              border: "none",
              borderRadius: "5px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            {isRegister ? "Register" : "Login"}
          </button>

          {/* 🔁 SWITCH */}
          <p style={{ marginTop: "20px", textAlign: "center" }}>
            {isRegister ? "Already have account?" : "New user?"}
            <span
              onClick={() => setIsRegister(!isRegister)}
              style={{
                color: "#2874f0",
                cursor: "pointer",
                marginLeft: "5px",
                fontWeight: "bold"
              }}
            >
              {isRegister ? "Login" : "Register"}
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;