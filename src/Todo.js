import './App.css';
import { useState, useEffect } from 'react';
import DateTime from './components/DateTime';

const todokey = 'todos';

function Todo() {
  const [todo, settodo] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setpriority] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [Todos, setTodos] = useState(() => {
    const storedTodos = localStorage.getItem(todokey);
    if (storedTodos) {
      try {
        return JSON.parse(storedTodos);
      } catch (error) {
        console.error("Failed to parse todos from localStorage", error);
        return [];
      }
    }
    return [];
  });

  const [editIndex, setEditIndex] = useState(-1);

  // Save todos to local storage
  useEffect(() => {
    localStorage.setItem(todokey, JSON.stringify(Todos));
  }, [Todos]);

  // Toggle body background for dark mode
  useEffect(() => {
    document.body.className = darkMode ? "bg-dark text-light" : "bg-light text-dark";
  }, [darkMode]);

  // Add new task
  const handleAdd = () => {
    if (todo.trim() !== "") {
      setTodos([
        ...Todos,
        { id: Date.now(), todo, isComplete: false, priority, dueDate }
      ]);
      settodo("");
      setpriority("");
      setDueDate("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };
  
  const isOverdue = (task) => {
    if (!task.dueDate || task.isComplete) return false;
    return new Date(task.dueDate) < new Date();
  };

  const handleclear = () => {
    setTodos([]);
    localStorage.removeItem(todokey);
  };

  const handleDelete = (id) => {
    setTodos(Todos.filter((task) => task.id !== id));
  };

  const handleEdit = (id) => {
    const task = Todos.find((t) => t.id === id);
    if (task) {
      settodo(task.todo);
      setpriority(task.priority);
      setDueDate(task.dueDate || "");
      setEditIndex(id);
    }
  };

  const handleComplete = (id) => {
    setTodos(
      Todos.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  };

  const handleUpdate = () => {
    if (todo.trim() !== "") {
      setTodos(
        Todos.map((task) =>
          task.id === editIndex ? { ...task, todo, priority, dueDate } : task
        )
      );
      settodo("");
      setpriority("");
      setDueDate("");
      setEditIndex(-1);
    }
  };

  const handleCancel = () => {
    settodo("");
    setpriority("");
    setDueDate("");
    setEditIndex(-1);
  };

  const handlechange = (e) => {
    settodo(e.target.value);
  };

  const priorityorder = { High: 1, Medium: 2, Low: 3 };
  const sortedtodos = [...Todos].sort(
    (a, b) => priorityorder[a.priority] - priorityorder[b.priority]
  );

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case "High":
        return "badge bg-danger";
      case "Medium":
        return "badge bg-warning text-dark";
      case "Low":
        return "badge bg-success";
      default:
        return "badge bg-secondary";
    }
  };

  // Progress calculation
  const completedTasks = Todos.filter((task) => task.isComplete).length;
  const progressPercent =
    Todos.length === 0 ? 0 : Math.round((completedTasks / Todos.length) * 100);

  // Progress bar color logic
  const getProgressBarColor = () => {
    if (progressPercent < 50) return "bg-danger";
    else if (progressPercent < 80) return "bg-warning";
    else return "bg-success";
  };

  return (
    <div
      className={`container my-5 p-4 rounded shadow ${
        darkMode ? "bg-dark text-light" : "bg-light text-dark"
      }`}
    >
      {/* Dark Mode Toggle */}
      <div className="d-flex justify-content-end mb-3">
        <div className="form-check form-switch">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            id="darkModeSwitch"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <label className="form-check-label ms-2" htmlFor="darkModeSwitch">
            {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
          </label>
        </div>
      </div>

      {/* Add Task Section */}
      <div className="addtodo text-center mb-4">
        <h2 className="text-primary mb-3"> Your Task</h2>
        <DateTime />
        <div className="input-group mb-3 w-75 mx-auto">
          <input
            onChange={handlechange}
            onKeyDown={handleKeyDown}
            value={todo}
            type="text"
            placeholder="Enter your task"
            className={`form-control ${
              darkMode ? "bg-dark text-light border-light" : ""
            }`}
            
          />
          <select
            className={`form-select ${
              darkMode ? "bg-dark text-light border-light" : ""
            }`}
            value={priority}
            onChange={(e) => setpriority(e.target.value)}
          >
            <option value="" disabled>
              Set Priority
            </option>
            <option value="High" className="text-danger">High</option>
            <option value="Medium" className="text-warning">Medium</option>
            <option value="Low" className="text-success">Low</option>
          </select>
          <input
            type="date"
            className={`form-control ${
              darkMode ? "bg-dark text-light border-light" : ""
            }`}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          {editIndex === -1 ? (
            <button onClick={handleAdd} className="btn btn-primary">
              ADD
            </button>
          ) : (
            <>
              <button onClick={handleUpdate} className="btn btn-success">
                UPDATE
              </button>
              <button
                onClick={handleCancel}
                className="btn btn-secondary ms-2"
              >
                CANCEL
              </button>
            </>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      {Todos.length > 0 && (
        <div className="w-75 mx-auto mb-4">
          <label className="form-label fw-bold">
            Progress: {progressPercent}%
          </label>
          <div className="progress" style={{ height: "25px" }}>
            <div
              className={`progress-bar ${getProgressBarColor()}`}
              role="progressbar"
              style={{ width: `${progressPercent}%` }}
              aria-valuenow={progressPercent}
              aria-valuemin="0"
              aria-valuemax="100"
            >
              {progressPercent}%
            </div>
          </div>
        </div>
      )}

      {/* Todo List */}
      <div className="d-flex flex-column align-items-center">
        {Todos.length === 0 ? (
          <p className="text-muted">No tasks added yet!</p>
        ) : (
          sortedtodos.map((item) => (
            <div
              key={item.id}
              className={`d-flex justify-content-between align-items-center border rounded p-3 mb-2 w-75 shadow-sm ${
                darkMode ? "bg-secondary text-light" : "bg-white text-dark"
              }`}
            >
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input me-3"
                  checked={item.isComplete}
                  onChange={() => handleComplete(item.id)}
                />
                <span
                  className={`fw-bold ${
                    item.isComplete
                      ? "text-decoration-line-through text-muted"
                      : ""
                  } ${isOverdue(item) ? "text-danger" : ""}`}
                >
                  {item.todo}{" "}
                  <span className={getPriorityBadgeClass(item.priority)}>
                    {item.priority}
                  </span>
                  {item.dueDate && (
                    <span className="badge bg-info ms-2">
                      Due: {item.dueDate}
                    </span>
                  )}
                  {isOverdue(item) && (
                    <span className="badge bg-danger ms-2">Overdue</span>
                  )}
                </span>
              </div>
              <div>
                <button
                  onClick={() => handleEdit(item.id)}
                  className="btn btn-outline-info btn-sm me-2"
                >
                  EDIT
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="btn btn-outline-danger btn-sm"
                >
                  DELETE
                </button>
              </div>
            </div>
          ))
        )}
        {Todos.length > 0 && (
          <button
            onClick={handleclear}
            className="btn btn-outline-danger btn-sm mt-3"
          >
            CLEAR ALL
          </button>
        )}
      </div>
    </div>
  );
}

export default Todo;
