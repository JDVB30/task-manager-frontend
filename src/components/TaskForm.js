// src/components/TaskForm.js
import React, { useState } from 'react';
import { taskService } from '../services/apiService';

const TaskForm = ({ onTaskCreated }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [assignedToUsername, setAssignedToUsername] = useState('admin');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const taskData = { title, description, dueDate, assignedToUsername };
    try {
      await taskService.createTask(taskData);
      alert('Tarea creada con éxito!');
      onTaskCreated(); // Llama a una función para actualizar la lista de tareas
    } catch (error) {
      alert('Error al crear la tarea');
    }
  };

  return (
  <form onSubmit={handleSubmit}>
    <label>
      Título:
      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
    </label>
    <label>
      Descripción:
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
    </label>
    <label>
      Fecha de vencimiento:
      <input type="datetime-local" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
    </label>
    <label>
      Asignar a:
      <input type="text" value={assignedToUsername} onChange={(e) => setAssignedToUsername(e.target.value)} />
    </label>
    <button type="submit">Crear Tarea</button>
  </form>
);
};

export default TaskForm;