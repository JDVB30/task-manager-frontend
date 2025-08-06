// src/pages/TasksPage.js
import React, { useEffect, useState } from 'react';
import { taskService } from '../services/apiService';
import TaskForm from '../components/TaskForm';

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const response = await taskService.getTasks();
      setTasks(response.data);
    } catch (error) {
      alert('Error al obtener las tareas');
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      alert('Tarea eliminada con éxito!');
      fetchTasks(); // Vuelve a cargar las tareas
    } catch (error) {
      alert('Error al eliminar la tarea');
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>Crear Tarea</h1>
      <TaskForm onTaskCreated={fetchTasks} />
      <hr />
      <h1>Mis Tareas</h1>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => handleDelete(task.id)}>Eliminar</button>
            {/* Agrega un botón para editar que muestre el formulario de edición */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TasksPage;