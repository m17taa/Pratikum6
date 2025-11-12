import React, { useState, useEffect } from 'react';
import { Form, Button, InputGroup } from 'react-bootstrap';

export default function TaskForm({ onAddTask, onUpdateTask, editingTask, onCancelEdit }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    } else {
      setTitle('');
      setDescription('');
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert('Judul tugas tidak boleh kosong.');

    const newTask = { title, description };
    if (editingTask) {
      onUpdateTask({ ...editingTask, ...newTask });
    } else {
      onAddTask(newTask);
    }

    setTitle('');
    setDescription('');
  };

  return (
    <Form onSubmit={handleSubmit} className="mb-3">
      <InputGroup className="mb-2">
        <Form.Control
          placeholder="Judul tugas..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <Button type="submit" variant={editingTask ? "warning" : "primary"}>
          {editingTask ? 'Update' : 'Tambah'}
        </Button>
        {editingTask && (
          <Button variant="secondary" className="ms-2" onClick={onCancelEdit}>
            Batal
          </Button>
        )}
      </InputGroup>

      <Form.Control
        as="textarea"
        rows={2}
        placeholder="Deskripsi tugas (opsional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
    </Form>
  );
}
