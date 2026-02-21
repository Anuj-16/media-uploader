import { createContext, useState, useEffect } from "react";
import API from "../services/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {
      setUser({ token });
    }

  }, []);

  const login = async (email, password) => {

    const res = await API.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);

    setUser(res.data.user);
    

  };

  const register = async (email, password) => {

    await API.post("/auth/register", {
      email,
      password,
    });

  };

  const logout = () => {

    localStorage.removeItem("token");

    window.location.href = "/";

  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
