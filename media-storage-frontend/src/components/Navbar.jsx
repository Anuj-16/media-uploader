import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

  const { logout } = useContext(AuthContext);

  return (
    <div>

      <h1 style={{marginLeft: "10px"}}>
        Media Storage
      </h1>
      <button style={{marginLeft: "10px"}}
        onClick={logout}
        >
        Logout
      </button>


    </div>
  );
}

export default Navbar;
