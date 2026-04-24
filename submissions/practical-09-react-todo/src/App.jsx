import { useState } from "react";
import "./App.css";

function UserCard({ name, role }) {
  return (
    <article className="info-card">
      <strong>{name}</strong>
      <span>{role}</span>
    </article>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <article className="widget">
      <h3>Лічильник</h3>
      <p className="widget__value">{count}</p>
      <div className="widget__actions">
        <button onClick={() => setCount(count + 1)}>+1</button>
        <button className="ghost" onClick={() => setCount(0)}>Reset</button>
      </div>
    </article>
  );
}

function ClickButton() {
  const handleClick = () => {
    alert("Кнопку натиснуто!");
  };

  return (
    <article className="widget">
      <h3>Подія onClick</h3>
      <p>Події в React записуються у camelCase.</p>
      <button onClick={handleClick}>Click me</button>
    </article>
  );
}

export default function App() {
  const fruits = ["Apple", "Banana", "Orange"];
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "Підготувати компонент", done: false },
    { id: 2, text: "Показати useState", done: true },
  ]);
  const [filter, setFilter] = useState("all");

  const addTask = () => {
    if (!text.trim()) {
      return;
    }

    setTasks((current) => [
      ...current,
      {
        id: Date.now(),
        text: text.trim(),
        done: false,
      },
    ]);
    setText("");
  };

  const toggleTask = (taskId) => {
    setTasks((current) =>
      current.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task)),
    );
  };

  const removeTask = (taskId) => {
    setTasks((current) => current.filter((task) => task.id !== taskId));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") {
      return !task.done;
    }

    if (filter === "done") {
      return task.done;
    }

    return true;
  });

  return (
    <main className="page">
      <header className="hero">
        <p className="eyebrow">Практична робота №9</p>
        <h1>React + Vite: props, state, події</h1>
        <p className="lead">
          На одній сторінці зібрані компоненти, props, стан, списки, key, умовний рендеринг і комплексне завдання
          Mini ToDo List з фільтрацією.
        </p>
      </header>

      <section className="grid">
        <div className="panel">
          <h2>Компоненти та props</h2>
          <div className="card-stack">
            <UserCard name="Іван" role="Student" />
            <UserCard name="Олена" role="Teacher" />
          </div>
        </div>

        <Counter />
        <ClickButton />

        <div className="panel">
          <h2>Списки та key</h2>
          <ul className="fruit-list">
            {fruits.map((fruit) => (
              <li key={fruit}>{fruit}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="panel panel--status">
        <div>
          <h2>Умовний рендеринг</h2>
          <p>{isLoggedIn ? "Ви увійшли" : "Увійдіть у систему"}</p>
        </div>
        <button className="ghost" onClick={() => setIsLoggedIn((current) => !current)}>
          Змінити стан
        </button>
      </section>

      <section className="panel todo">
        <div className="todo__header">
          <div>
            <h2>Mini ToDo</h2>
            <p>Додавання задач, видалення, відмітка виконання та фільтр All / Active / Done.</p>
          </div>
          <div className="filters">
            <button className={filter === "all" ? "active" : ""} onClick={() => setFilter("all")}>All</button>
            <button className={filter === "active" ? "active" : ""} onClick={() => setFilter("active")}>Active</button>
            <button className={filter === "done" ? "active" : ""} onClick={() => setFilter("done")}>Done</button>
          </div>
        </div>

        <div className="todo__composer">
          <input
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Нова задача"
          />
          <button onClick={addTask}>Add</button>
        </div>

        <ul className="todo__list">
          {filteredTasks.map((task) => (
            <li key={task.id}>
              <button className="todo__toggle" onClick={() => toggleTask(task.id)}>
                {task.done ? "Виконано" : "Активна"}
              </button>
              <span className={task.done ? "done" : ""}>{task.text}</span>
              <button className="ghost" onClick={() => removeTask(task.id)}>x</button>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
