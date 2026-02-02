import { TaskProvider } from './context/TaskContext';
import { TaskForm } from './components/TaskForm';
import { Column } from './components/Column';

function App() {
  return (
    <TaskProvider>
      <h1>Kanban</h1>
      <TaskForm />

      <div className="board">
        <Column status="Pendientes" />
        <Column status="En Progreso" />
        <Column status="Done" />
      </div>
    </TaskProvider>
  );
}

export default App;
