import React from "react";
import "./App.css";
import Task1 from "./tasks/Task1.jsx";
import Task2 from "./tasks/Task2.jsx";
import Task3 from "./tasks/Task3.jsx";
import Task4 from "./tasks/Task4.jsx";
import Task5 from "./tasks/Task5.jsx";
import Task6 from "./tasks/Task6.jsx";
import Task7 from "./tasks/Task7.jsx";
import Task8 from "./tasks/Task8.jsx";
import Task9 from "./tasks/Task9.jsx";
import Task10 from "./tasks/Task10.jsx";
import Task11 from "./tasks/Task11.jsx";
import Task12 from "./tasks/Task12.jsx";
import Task13 from "./tasks/Task13.jsx";

const App = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Day – React Portals Tasks</h1>
        <p className="app-subtitle">
          Each card below demonstrates a different portal concept.
        </p>
      </header>

      <div className="tasks-grid">
        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task1 – Intro</h2>
            <span className="task-badge">T1</span>
          </div>
          <p className="task-description">
            Short explanation of what React Portals are and why they are used.
          </p>
          <div className="task-body">
            <Task1 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task2 – Basic Portal</h2>
            <span className="task-badge">T2</span>
          </div>
          <p className="task-description">
            Render a simple div outside the main DOM tree.
          </p>
          <div className="task-body">
            <Task2 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task3 – Modal</h2>
            <span className="task-badge">T3</span>
          </div>
          <p className="task-description">
            Implement a modal dialog using React Portals.
          </p>
          <div className="task-body">
            <Task3 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task4 – CSS Isolation</h2>
            <span className="task-badge">T4</span>
          </div>
          <p className="task-description">
            Custom styles for portal elements without affecting parent.
          </p>
          <div className="task-body">
            <Task4 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task5 – Event Bubbling</h2>
            <span className="task-badge">T5</span>
          </div>
          <p className="task-description">
            Show how click events bubble from portal to parent.
          </p>
          <div className="task-body">
            <Task5 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task6 – Click Outside</h2>
            <span className="task-badge">T6</span>
          </div>
          <p className="task-description">
            Close the modal when clicking outside using portals.
          </p>
          <div className="task-body">
            <Task6 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task7 – Nested Portals</h2>
            <span className="task-badge">T7</span>
          </div>
          <p className="task-description">
            Render a portal from inside another portal component.
          </p>
          <div className="task-body">
            <Task7 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task8 – Form</h2>
            <span className="task-badge">T8</span>
          </div>
          <p className="task-description">
            Form rendered in a portal with submit handling.
          </p>
          <div className="task-body">
            <Task8 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task9 – Multiple Portals</h2>
            <span className="task-badge">T9</span>
          </div>
          <p className="task-description">
            Render two independent portal components on the same page.
          </p>
          <div className="task-body">
            <Task9 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task10 – Tooltip</h2>
            <span className="task-badge">T10</span>
          </div>
          <p className="task-description">
            Show tooltip on hover using a portal.
          </p>
          <div className="task-body">
            <Task10 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task11 – Animation</h2>
            <span className="task-badge">T11</span>
          </div>
          <p className="task-description">
            Animate portal components on mount/unmount with CSS.
          </p>
          <div className="task-body">
            <Task11 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task12 – useRef</h2>
            <span className="task-badge">T12</span>
          </div>
          <p className="task-description">
            Access DOM nodes rendered inside a portal using useRef.
          </p>
          <div className="task-body">
            <Task12 />
          </div>
        </section>

        <section className="task-card">
          <div className="task-header">
            <h2 className="task-title">Task13 – Reusable Portal</h2>
            <span className="task-badge">T13</span>
          </div>
          <p className="task-description">
            Higher-order component that wraps children with portal behaviour.
          </p>
          <div className="task-body">
            <Task13 />
          </div>
        </section>
      </div>
    </div>
  );
};

export default App;
