import { useState, useEffect } from "react";
import api from "../api/axios.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  const [todos, setTodos] = useState([]);
  const [form, setForm] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const { data } = await api.get("/todos");
      setTodos(data.data);
    } catch {
      setError("Failed to load todos");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (editId) {
        const current = todos.find((t) => t.id === editId);
        const { data } = await api.put(`/todos/${editId}`, {
          ...form,
          completed: current?.completed ?? false,
        });
        setTodos(todos.map((t) => (t.id === editId ? data.data : t)));
        setEditId(null);
      } else {
        const { data } = await api.post("/todos", form);
        setTodos([data.data, ...todos]);
      }
      setForm({ title: "", description: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Error saving todo");
    }
  };

  const handleEdit = (todo) => {
    setEditId(todo.id);
    setForm({ title: todo.title, description: todo.description || "" });
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t.id !== id));
    } catch {
      setError("Failed to delete todo");
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const { data } = await api.put(`/todos/${todo.id}`, {
        title: todo.title,
        description: todo.description,
        completed: !todo.completed,
      });
      setTodos(todos.map((t) => (t.id === todo.id ? data.data : t)));
    } catch {
      setError("Failed to update todo");
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({ title: "", description: "" });
  };

  return (
    <div className="dashboard">
      <h2>Welcome, {user?.name}</h2>

      {error && <p className="error">{error}</p>}

      <div className="crud-form">
        <h3>{editId ? "Edit Todo" : "Add New Todo"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <textarea
            placeholder="Description (optional)"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            rows={3}
          />
          <div className="form-actions">
            <button type="submit">{editId ? "Update" : "Add Todo"}</button>
            {editId && (
              <button type="button" onClick={cancelEdit} className="btn-cancel">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="todo-list">
        <h3>Your Todos ({todos.length})</h3>
        {todos.length === 0 && (
          <p className="empty">No todos yet. Add one above!</p>
        )}
        {todos.map((todo) => (
          <div key={todo.id} className={`todo-card ${todo.completed ? "completed" : ""}`}>
            <div className="todo-content">
              <h4>{todo.title}</h4>
              {todo.description && <p>{todo.description}</p>}
            </div>
            <div className="todo-actions">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo)}
                title="Toggle complete"
              />
              <button onClick={() => handleEdit(todo)} className="btn-edit">
                Edit
              </button>
              <button onClick={() => handleDelete(todo.id)} className="btn-delete">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
