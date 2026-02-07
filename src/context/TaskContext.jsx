import { createContext, useState, useEffect } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) setTasks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const updateTaskStatus = (id, status) => {
    setTasks(
      tasks.map(t =>
        t.id === id ? { ...t, status } : t
      )
    );
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      deleteTask,
      updateTaskStatus
    }}>
      {children}
    </TaskContext.Provider>
  );
};
