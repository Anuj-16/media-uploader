import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { register } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleRegister = async () => {

    try {

      await register(email, password);

      // alert("Registered");
      window.location.href = "/";

    } catch {
      alert("Register failed");
    }

  };

  return (
    <div>

      <div>

        <h2 style={{marginLeft: "10px"}}>
          Register
        </h2>

        <input
          style={{marginLeft: "10px"}}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={{marginLeft: "10px"}}
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={{marginLeft: "10px"}}
          onClick={handleRegister}
          >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;
