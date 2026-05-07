# Assignment 3 - Interactive Todo List App

A Todo List application built in two versions: **Vanilla JavaScript** and **React**.

---

## 🚀 How to Run

### Vanilla JS (Part A)
1. Open the `vanilla/` folder
2. Double-click `index.html`
3. It opens directly in your browser — no setup needed

### React App (Part B)
1. Open Git Bash or a terminal
2. Navigate to the react folder:
   ```bash
   cd react-todo
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the app:
   ```bash
   npm start
   ```
5. Opens at `http://localhost:3000` in your browser

---

## ✨ Features

- ✅ Add new tasks
- ✅ Delete tasks
- ✅ Mark tasks as complete (strikethrough)
- ✅ Task counter — shows total and completed tasks
- ✅ LocalStorage persistence — tasks saved on reload
- ✅ Clear All button with confirmation dialog
- ✅ Double-click to edit a task (bonus)

---

## 🛠️ Built With

### Part A — Vanilla JavaScript
- HTML5
- CSS3
- JavaScript (ES6+)
- localStorage API

### Part B — React
- React 18
- useState Hook
- useEffect Hook
- localStorage API
- CSS (App.css)

---

## 🧩 React Components

| Component | Purpose |
|---|---|
| `App` | Root component — manages all state |
| `TodoForm` | Input field and Add button |
| `TodoList` | Renders the list of todos |
| `TodoItem` | Single todo with toggle, delete, and edit |
| `TodoCounter` | Displays total and completed count |

---

## 📦 LocalStorage

Both versions persist tasks using `localStorage`:
- Tasks are **loaded** when the page/app first opens
- Tasks are **saved** every time you add, delete, complete, or edit a task
- Tasks are **cleared** when you use the Clear All button

---

