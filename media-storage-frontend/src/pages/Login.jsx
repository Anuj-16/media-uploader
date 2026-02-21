import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogin = async () => {

    try {

      await login(email, password);

      navigate("../pages/Dashboard");

    } catch {
      alert("Login failed");
    }

  };

  return (
    <div>

      <div>

        <h2 style={{marginLeft: "10px"}}>
          Login
        </h2>

        <input
          style={{marginLeft: "10px"}}
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={{marginLeft: "10px"}}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          style={{marginLeft: "10px"}}
        >
          Login
        </button>

        <Link to="/register">
          <p style={{ marginTop: "20px", color: "blue", 
            cursor: "pointer", textDecoration: "underline",
            marginLeft: "10px"
            }}>
            Create Account
          </p>
        </Link>

      </div>

    </div>
  );
}

export default Login;
