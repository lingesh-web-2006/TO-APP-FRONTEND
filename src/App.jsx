import React, { useState, useEffect } from 'react';
import { todoService } from './services/api';
import { Plus, Check, Trash2, LayoutList } from 'lucide-react';
import './index.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const data = await todoService.getAllTodos();
      // Sort so uncompleted are first
      const sorted = data.sort((a, b) => a.completed === b.completed ? 0 : a.completed ? 1 : -1);
      setTodos(sorted);
    } catch (error) {
      console.error('Failed to fetch todos:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      const newTodo = await todoService.createTodo({
        title: inputValue.trim(),
        completed: false
      });
      setTodos([{ ...newTodo }, ...todos]);
      setInputValue('');
    } catch (error) {
      console.error('Failed to create todo:', error);
    }
  };

  const handleToggleComplete = async (todo) => {
    try {
      const updatedTodo = await todoService.updateTodo(todo.id, {
        ...todo,
        completed: !todo.completed
      });

      setTodos(todos.map(t =>
        t.id === updatedTodo.id ? updatedTodo : t
      ).sort((a, b) => a.completed === b.completed ? 0 : a.completed ? 1 : -1));
    } catch (error) {
      console.error('Failed to update todo:', error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await todoService.deleteTodo(id);
      setTodos(todos.filter(t => t.id !== id));
    } catch (error) {
      console.error('Failed to delete todo:', error);
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>Task Manager</h1>
        <p>Stay organized, focused, and productive.</p>
      </header>

      <form className="todo-form" onSubmit={handleAddTodo}>
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit" className="btn-primary" disabled={!inputValue.trim()}>
          <Plus size={20} />
          Add
        </button>
      </form>

      {loading ? (
        <div className="empty-state">Loading tasks...</div>
      ) : todos.length === 0 ? (
        <div className="empty-state">
          <LayoutList />
          <p>No tasks yet. Add one above to get started!</p>
        </div>
      ) : (
        <ul className="todo-list">
          {todos.map(todo => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div
                className="checkbox-container"
                onClick={() => handleToggleComplete(todo)}
              >
                <Check />
              </div>

              <span className="todo-text">{todo.title}</span>

              <button
                className="btn-delete"
                onClick={() => handleDelete(todo.id)}
                aria-label="Delete task"
              >
                <Trash2 size={18} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
