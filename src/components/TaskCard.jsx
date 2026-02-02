import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

export const TaskCard = ({ task }) => {
  const { deleteTask, updateTaskStatus } = useContext(TaskContext);

  const next = {
    'Pendientes': 'En Progreso',
    'En Progreso': 'Done',
    'Done': 'Done'
  };

  const prev = {
    'Pendientes': 'Pendientes',
    'En Progreso': 'Pendientes',
    'Done': 'En Progreso'
  };

  const priorityClass =
    task.priority === 'Alta' ? 'high' :
    task.priority === 'Media' ? 'medium' :
    'low';

  return (
    <div className={`card ${priorityClass}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p><strong>Prioridad:</strong> {task.priority}</p>

      <div className="card-buttons">
        <button onClick={() => updateTaskStatus(task.id, prev[task.status])}>
          ◀
        </button>

        <button onClick={() => updateTaskStatus(task.id, next[task.status])}>
          ▶
        </button>

        <button onClick={() => deleteTask(task.id)}>
          🗑
        </button>
      </div>
    </div>
  );
};

