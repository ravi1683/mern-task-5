import React, { useState, useEffect } from "react";

function App() {
  const [task, setTask] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [tasks, setTasks] = useState([]);

  // ✅ FORMAT TIME (AM/PM)
  const formatTime = (time) => {
    if (!time) return "";

    let [hours, minutes] = time.split(":");
    hours = parseInt(hours);

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${hours}:${minutes} ${ampm}`;
  };

  // ✅ FETCH TASKS
  const fetchTasks = async () => {
    const res = await fetch("http://localhost:5000/api/tasks");
    const data = await res.json();
    console.log(data); // DEBUG
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ ADD TASK
  const addTask = async () => {
    if (!task || !startTime || !endTime) {
      alert("Please enter task and time");
      return;
    }

    if (endTime <= startTime) {
      alert("End time must be after start time");
      return;
    }

    await fetch("http://localhost:5000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: task,
        startTime: startTime,
        endTime: endTime,
      }),
    });

    setTask("");
    setStartTime("");
    setEndTime("");

    fetchTasks();
  };

  // ✅ DELETE TASK
  const deleteTask = async (id) => {
    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>To-Do App ⏰</h1>

      {/* INPUT */}
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <br /><br />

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

      <br /><br />

      <button onClick={addTask}>Add Task</button>

      {/* LIST */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((t) => (
          <li key={t._id} style={{ marginTop: "10px" }}>
            {t.name} ⏰{" "}
            {t.startTime ? formatTime(t.startTime) : "No Time"} →{" "}
            {t.endTime ? formatTime(t.endTime) : ""}

            <button
              onClick={() => deleteTask(t._id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;