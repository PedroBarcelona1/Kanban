import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';
import { useForm } from '../hooks/useForm';

export const TaskForm = () => {
  const { addTask } = useContext(TaskContext);

  const { values, handleChange, resetForm } = useForm({
    title: '',
    description: '',
    priority: 'Media'
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask({
      id: Date.now(),
      title: values.title,
      description: values.description,
      priority: values.priority,
      status: 'Pendientes'
    });

    resetForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Título"
        value={values.title}
        onChange={handleChange}
        required
      />

      <input
        name="description"
        placeholder="Descripción"
        value={values.description}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={values.priority}
        onChange={handleChange}
      >
        <option>Alta</option>
        <option>Media</option>
        <option>Baja</option>
      </select>

      <button type="submit">Añadir</button>
    </form>
  );
};
