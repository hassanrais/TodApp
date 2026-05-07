import { useState, useEffect } from "react";

/* ─── Styles (injected as a style tag) ─────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#0d0d0f;--surface:#17171a;--border:#2a2a30;
  --accent:#e8ff47;--accent-dim:#b8cc2a;
  --text:#f0f0f0;--muted:#6b6b7a;--danger:#ff4747;
}
body{font-family:'DM Mono',monospace;background:var(--bg);color:var(--text);min-height:100vh}
.app{max-width:580px;margin:0 auto;padding:3rem 1rem 6rem}
h1{font-family:'Syne',sans-serif;font-weight:800;font-size:3rem;letter-spacing:-2px;color:var(--accent);line-height:1}
.subtitle{font-size:.75rem;color:var(--muted);margin-top:.4rem;letter-spacing:1px;text-transform:uppercase;margin-bottom:2.5rem}

/* Counter */
.counter{display:flex;gap:1rem;margin-bottom:1.5rem}
.chip{background:var(--surface);border:1px solid var(--border);border-radius:999px;padding:.3rem .9rem;font-size:.72rem;letter-spacing:1px;color:var(--muted);text-transform:uppercase}
.chip b{color:var(--accent)}

/* Form */
.todo-form{display:flex;gap:.6rem;margin-bottom:1.5rem}
.todo-form input{flex:1;background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:.75rem 1rem;color:var(--text);font-family:'DM Mono',monospace;font-size:.875rem;outline:none;transition:border-color .2s}
.todo-form input:focus{border-color:var(--accent)}
.todo-form input::placeholder{color:var(--muted)}
.btn-add{background:var(--accent);color:#000;font-family:'DM Mono',monospace;font-weight:700;font-size:.85rem;padding:.75rem 1.2rem;border:none;border-radius:8px;cursor:pointer;transition:background .15s}
.btn-add:hover{background:var(--accent-dim)}

/* List */
.todo-list{list-style:none;display:flex;flex-direction:column;gap:.5rem}
.empty{text-align:center;color:var(--muted);font-size:.8rem;padding:2.5rem 0;letter-spacing:.5px}

/* Item */
.todo-item{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:.85rem 1rem;display:flex;align-items:center;gap:.75rem;animation:slideIn .2s ease;transition:border-color .2s,opacity .2s}
.todo-item.done{opacity:.5;border-color:#3a3a45}
@keyframes slideIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:translateY(0)}}
.task-text{flex:1;font-size:.875rem;cursor:pointer;word-break:break-word;user-select:none}
.todo-item.done .task-text{text-decoration:line-through;color:var(--muted)}
.btn-del{background:transparent;border:none;color:var(--muted);font-size:1rem;padding:.2rem .4rem;border-radius:4px;cursor:pointer;transition:all .15s;font-family:'DM Mono',monospace}
.btn-del:hover{color:var(--danger);background:rgba(255,71,71,.1)}

/* Edit */
.edit-input{flex:1;background:transparent;border:none;border-bottom:1px solid var(--accent);color:var(--text);font-family:'DM Mono',monospace;font-size:.875rem;outline:none;padding:.1rem 0}

/* Actions */
.actions{margin-top:1.5rem;display:flex;justify-content:flex-end}
.btn-clear{background:transparent;border:1px solid var(--border);color:var(--muted);font-family:'DM Mono',monospace;font-size:.72rem;padding:.4rem .9rem;letter-spacing:1px;text-transform:uppercase;border-radius:8px;cursor:pointer;transition:all .15s}
.btn-clear:hover{border-color:var(--danger);color:var(--danger)}
`;

/* ─── TodoForm ───────────────────────────────────────────────── */
function TodoForm({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText("");
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        autoComplete="off"
      />
      <button type="submit" className="btn-add">+ Add</button>
    </form>
  );
}

/* ─── TodoCounter ────────────────────────────────────────────── */
function TodoCounter({ todos }) {
  const total     = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  return (
    <div className="counter">
      <span className="chip">Total: <b>{total}</b></span>
      <span className="chip">Done: <b>{completed}</b></span>
    </div>
  );
}

/* ─── TodoItem ───────────────────────────────────────────────── */
function TodoItem({ todo, onDelete, onToggle, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  function handleDoubleClick() {
    if (todo.completed) return;
    setEditing(true);
  }

  function finishEdit() {
    setEditing(false);
    if (editText.trim()) onEdit(todo.id, editText.trim());
    else setEditText(todo.text);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") finishEdit();
    if (e.key === "Escape") { setEditText(todo.text); setEditing(false); }
  }

  return (
    <li className={`todo-item${todo.completed ? " done" : ""}`}>
      {editing ? (
        <input
          className="edit-input"
          value={editText}
          autoFocus
          onChange={(e) => setEditText(e.target.value)}
          onBlur={finishEdit}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span
          className="task-text"
          onClick={() => onToggle(todo.id)}
          onDoubleClick={handleDoubleClick}
        >
          {todo.text}
        </span>
      )}
      <button className="btn-del" onClick={() => onDelete(todo.id)} title="Delete">✕</button>
    </li>
  );
}

/* ─── TodoList ───────────────────────────────────────────────── */
function TodoList({ todos, onDelete, onToggle, onEdit }) {
  if (todos.length === 0) {
    return <ul className="todo-list"><li className="empty">— No tasks yet —</li></ul>;
  }
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={onDelete}
          onToggle={onToggle}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}

/* ─── App (root) ─────────────────────────────────────────────── */
export default function App() {
  const [todos, setTodos] = useState([]);

  // useEffect: load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("react-todos");
    if (stored) {
      setTodos(JSON.parse(stored));
      console.log("[ReactTodo] Loaded from localStorage");
    }
  }, []);

  // useEffect: save to localStorage whenever todos change
  useEffect(() => {
    localStorage.setItem("react-todos", JSON.stringify(todos));
    console.log("[ReactTodo] Saved", todos.length, "task(s) to localStorage");
  }, [todos]);

  function handleAdd(text) {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), text, completed: false },
    ]);
  }

  function handleDelete(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function handleToggle(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function handleEdit(id, newText) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText } : t))
    );
  }

  function handleClearAll() {
    if (todos.length === 0) return;
    if (window.confirm("Remove all tasks? This cannot be undone.")) {
      setTodos([]);
    }
  }

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <h1>TODOS</h1>
        <p className="subtitle">Stay on top of it</p>

        <TodoCounter todos={todos} />
        <TodoForm onAdd={handleAdd} />
        <TodoList
          todos={todos}
          onDelete={handleDelete}
          onToggle={handleToggle}
          onEdit={handleEdit}
        />

        <div className="actions">
          <button className="btn-clear" onClick={handleClearAll}>
            Clear All
          </button>
        </div>
      </div>
    </>
  );
}
