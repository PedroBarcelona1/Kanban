import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export const Profile = () => {
  const { user, setUser } = useContext(AuthContext);

  return (
    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
      <img src={user.picture} width="40" />
      <span>{user.name}</span>
      <button onClick={() => setUser(null)}>Cerrar sesión</button>
    </div>
  );
};
