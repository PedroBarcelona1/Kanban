import { useContext, useEffect, useRef } from "react";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { TaskProvider } from "./context/TaskContext";
import { TaskForm } from "./components/TaskForm";
import { Column } from "./components/Column";
import { Profile } from "./components/Profile";

function AppContent() {
  const { user, handleGoogle } = useContext(AuthContext);
  const initialized = useRef(false);

  useEffect(() => {
  if (!initialized.current && !user && window.google?.accounts?.id) {
    initialized.current = true;

    window.google.accounts.id.initialize({
      client_id: "969200598159-ld0skb7uhmdc87fe2q59uc44uoe5s394.apps.googleusercontent.com",
      callback: handleGoogle,
      use_fedcm_for_prompt: false, 
    });

    window.google.accounts.id.prompt();
  }
}, [user]);

  if (!user) {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h2>Inicia sesión con Google</h2>
      </div>
    );
  }

  return (
    <div>
      <Profile />
      <TaskForm />
      <div className="board">
        <Column status="Pendientes" />
        <Column status="En Progreso" />
        <Column status="Done" />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <TaskProvider>
        <h1 style={{ textAlign: "center" }}>Kanban</h1>
        <AppContent />
      </TaskProvider>
    </AuthProvider>
  );
}
