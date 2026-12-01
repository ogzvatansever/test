"use client";

import { useState } from "react";

export default function HomePage() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  function addTask(event) {
    event.preventDefault();
    const text = task.trim();
    if (!text) return;
    setTasks((current) => [...current, { id: crypto.randomUUID(), text, done: false }]);
    setTask("");
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  }

  function removeTask(id) {
    setTasks((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main className="page-shell">
      <section className="hero">
        <p className="eyebrow">A tiny Next.js app</p>
        <h1>Make a little progress.</h1>
        <p className="intro">
          Add a task, mark it done, or remove it. These actions run right in
          your browser, so they work on static hosting too.
        </p>
      </section>

      <section className="task-card" aria-labelledby="tasks-heading">
        <h2 id="tasks-heading">Your tasks</h2>
        <form className="task-form" onSubmit={addTask}>
          <label className="visually-hidden" htmlFor="new-task">
            New task
          </label>
          <input
            id="new-task"
            onChange={(event) => setTask(event.target.value)}
            placeholder="What would you like to do?"
            value={task}
          />
          <button type="submit">Add task</button>
        </form>
        {tasks.length ? (
          <ul className="task-list">
            {tasks.map((item) => (
              <li className="task-item" key={item.id}>
                <label className={item.done ? "task-done" : ""}>
                  <input
                    checked={item.done}
                    onChange={() => toggleTask(item.id)}
                    type="checkbox"
                  />
                  {item.text}
                </label>
                <button
                  aria-label={`Remove ${item.text}`}
                  className="remove-button"
                  onClick={() => removeTask(item.id)}
                  type="button"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-state">No tasks yet. Add one to get started.</p>
        )}
      </section>
    </main>
  );
}
