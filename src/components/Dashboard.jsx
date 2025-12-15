import React, { useState, useEffect } from "react";

function Dashboard({ user, setUser }) {
  const [todo, setTodo] = useState(JSON.parse(localStorage.getItem(`${user.email}-todo`) || "[]"));
  const [inProgress, setInProgress] = useState(JSON.parse(localStorage.getItem(`${user.email}-inProgress`) || "[]"));
  const [done, setDone] = useState(JSON.parse(localStorage.getItem(`${user.email}-done`) || "[]"));

  const [inputTodo, setInputTodo] = useState("");
  const [inputInProgress, setInputInProgress] = useState("");
  const [inputDone, setInputDone] = useState("");

  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);

  useEffect(() => localStorage.setItem(`${user.email}-todo`, JSON.stringify(todo)), [todo]);
  useEffect(() => localStorage.setItem(`${user.email}-inProgress`, JSON.stringify(inProgress)), [inProgress]);
  useEffect(() => localStorage.setItem(`${user.email}-done`, JSON.stringify(done)), [done]);

  const addTask = (column) => {
    if (column === "todo" && inputTodo) { setTodo([...todo, inputTodo]); setInputTodo(""); }
    if (column === "inProgress" && inputInProgress) { setInProgress([...inProgress, inputInProgress]); setInputInProgress(""); }
    if (column === "done" && inputDone) { setDone([...done, inputDone]); setInputDone(""); }
  };

  const deleteTask = (column, index) => {
    if (column === "todo") setTodo(todo.filter((_, i) => i !== index));
    if (column === "inProgress") setInProgress(inProgress.filter((_, i) => i !== index));
    if (column === "done") setDone(done.filter((_, i) => i !== index));
  };

  const updateTask = (column, index) => {
    let newValue = prompt(
      "Update Task:",
      column === "todo" ? todo[index] :
      column === "inProgress" ? inProgress[index] :
      done[index]
    );
    if (!newValue) return;
    if (column === "todo") { const newTasks = [...todo]; newTasks[index] = newValue; setTodo(newTasks); }
    if (column === "inProgress") { const newTasks = [...inProgress]; newTasks[index] = newValue; setInProgress(newTasks); }
    if (column === "done") { const newTasks = [...done]; newTasks[index] = newValue; setDone(newTasks); }
  };

  const handleDrop = (column) => {
    if (!draggedTask) return;
    if (column === "todo") setTodo([...todo, draggedTask]);
    if (column === "inProgress") setInProgress([...inProgress, draggedTask]);
    if (column === "done") setDone([...done, draggedTask]);

    if (draggedFrom === "todo") setTodo(todo.filter(t => t !== draggedTask));
    if (draggedFrom === "inProgress") setInProgress(inProgress.filter(t => t !== draggedTask));
    if (draggedFrom === "done") setDone(done.filter(t => t !== draggedTask));

    setDraggedTask(null);
    setDraggedFrom(null);
  };

  const renderColumn = (title, tasks, input, setInput, columnName, color) => (
    <div
      className="bg-white p-4 rounded shadow flex-1 min-w-62.5 mb-4 md:mb-0"
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => handleDrop(columnName)}
    >
      <h2 className="font-bold mb-2">{title}</h2>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="New Task"
        className="w-full p-2 border rounded mb-2"
      />
      <button
        onClick={() => addTask(columnName)}
        className={`w-full mb-2 rounded text-white p-2`}
        style={{ backgroundColor: color }}
      >
        Add
      </button>
      <ul>
        {tasks.map((t, i) => (
          <li
            key={i}
            draggable
            onDragStart={() => { setDraggedTask(t); setDraggedFrom(columnName); }}
            className="flex justify-between items-center p-2 border-b mb-1 cursor-move"
          >
            <span>{t}</span>
            <div className="flex gap-2">
              <button onClick={() => updateTask(columnName, i)} className="text-blue-500">Update</button>
              <button onClick={() => deleteTask(columnName, i)} className="text-red-500">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="min-h-screen p-4 bg-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
        <h1 className="text-2xl font-bold mb-2 md:mb-0">Welcome, {user.email}</h1>
        <button
          className="bg-red-500 text-white p-2 rounded"
          onClick={() => {
            localStorage.removeItem("currentUser");
            setUser(null);
          }}
        >
          Logout
        </button>
      </div>
      <div className="flex flex-col md:flex-row gap-4">
        {renderColumn("Todo", todo, inputTodo, setInputTodo, "todo", "#3b82f6")}
        {renderColumn("In Progress", inProgress, inputInProgress, setInputInProgress, "inProgress", "#f59e0b")}
        {renderColumn("Done", done, inputDone, setInputDone, "done", "#10b981")}
      </div>
    </div>
  );
}

export default Dashboard;
