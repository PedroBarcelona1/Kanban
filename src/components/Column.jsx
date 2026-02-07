import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { TaskCard } from "./TaskCard";

export const Column = ({ status }) => {
  const { tasks } = useContext(TaskContext);

  const filtered = tasks.filter(t => t.status === status);

  return (
    <div className="column">
      <h2>{status}</h2>
      {filtered.map(task => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
};
