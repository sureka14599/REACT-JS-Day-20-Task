import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task5.css";

const Task5InnerBox = ({ onChildClick }) => {
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const node = (
    <button className="task5-inner" onClick={onChildClick}>
      Click me (portal child)
    </button>
  );

  return createPortal(node, portalRoot);
};

const Task5 = () => {
  const [log, setLog] = useState([]);

  const handleParentClick = () => {
    setLog((prev) => [...prev, "Parent handler fired"]);
  };

  const handleChildClick = () => {
    setLog((prev) => [...prev, "Portal child handler fired"]);
  };

  return (
    <div className="task5" onClick={handleParentClick}>
      <p className="task5-text">
        Click the floating button; notice both child and parent handlers run.
      </p>
      <Task5InnerBox onChildClick={handleChildClick} />
      <ul className="task5-log">
        {log.map((item, index) => (
          <li key={index} className="task5-log-item">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Task5;
