import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const formatTime = (time) => {
    if (!time) return "";
    let [h, m] = time.split(":");
    h = parseInt(h);
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${m} ${ampm}`;
  };

  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks");
    const data = await res.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async () => {
    if (!task || !startTime || !endTime) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      await fetch(`http://localhost:5000/api/tasks/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: task, startTime, endTime }),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: task, startTime, endTime }),
      });
    }

    setTask("");
    setStartTime("");
    setEndTime("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    });
    fetchTasks();
  };

  const editTask = (t) => {
    setTask(t.name);
    setStartTime(t.startTime);
    setEndTime(t.endTime);
    setEditId(t._id);
  };

  return (
    <div className={darkMode ? "container dark" : "container"}>
      <div className="card">
        <h1>To-Do App ⏰</h1>

        {/* DARK MODE BUTTON */}
        <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
        </button>

        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task"
        />

        <div className="time-inputs">
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={handleSubmit}>
          {editId ? "Update Task" : "Add Task"}
        </button>

        <ul>
          {tasks.map((t) => (
            <li key={t._id}>
              <span>
                {t.name} ⏰ {formatTime(t.startTime)} → {formatTime(t.endTime)}
              </span>

              <div>
                <button className="edit" onClick={() => editTask(t)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteTask(t._id)}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;