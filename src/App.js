import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import { v4 as uuidv4 } from 'uuid';
import './style.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTaskId, setEditingTaskId] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('react_todos_v1');
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('react_todos_v1', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = ({ title, description }) => {
    const newTask = {
      id: uuidv4(),
      title,
      description,
      completed: false,
      createdAt: Date.now()
    };
    setTasks([newTask, ...tasks]);
  };

  const updateTask = (updated) => {
    setTasks(tasks.map(t => (t.id === updated.id ? updated : t)));
    setEditingTaskId(null);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const startEdit = (id) => setEditingTaskId(id);
  const cancelEdit = () => setEditingTaskId(null);

  const editingTask = tasks.find(t => t.id === editingTaskId) || null;

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8}>
          <Card>
            <Card.Body>
              <h3 className="mb-3 text-center">📋 TodoList React CRUD</h3>

              <TaskForm
                onAddTask={addTask}
                onUpdateTask={updateTask}
                editingTask={editingTask}
                onCancelEdit={cancelEdit}
              />

              <TaskList
                tasks={tasks}
                onDelete={deleteTask}
                onEdit={startEdit}
                onToggleComplete={toggleComplete}
              />
            </Card.Body>
          </Card>

          <p className="text-muted mt-3 small text-center">
            Data disimpan otomatis di browser (localStorage)
          </p>
        </Col>
      </Row>
    </Container>
  );
}

export default App;
