import { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const handleGoogle = (response) => {
    const decoded = jwtDecode(response.credential);
    setUser(decoded);
  };

  return (
    <AuthContext.Provider value={{ user, setUser, handleGoogle }}>
      {children}
    </AuthContext.Provider>
  );
};
