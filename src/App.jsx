import { useState } from "react";

export default function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(["Learn React", "Complete Assignment"]);

  function addTask(e) {
    e.preventDefault();
    if (!task.trim()) return;
    setTodos([...todos, task]);
    setTask("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Blessing's React App</h1>
      <p>This is my first React application created using Vite.</p>

      <form onSubmit={addTask} style={{ marginTop: 20 }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit" style={{ marginLeft: 10 }}>
          Add Task
        </button>
      </form>

      <ul style={{ marginTop: 20 }}>
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
