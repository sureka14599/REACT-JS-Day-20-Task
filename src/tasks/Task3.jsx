import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task3.css";

const Task3Modal = ({ onClose }) => {
  const portalRoot = document.getElementById("portal-root");

  if (!portalRoot) return null;

  const modalNode = (
    <div className="task3-backdrop">
      <div className="task3-modal">
        <h3 className="task3-title">Task3 Modal via Portal</h3>
        <p className="task3-body">
          This dialog is mounted into <code>#portal-root</code> but feels like a
          normal React child.
        </p>
        <button className="task3-close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );

  return createPortal(modalNode, portalRoot);
};

const Task3 = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="task3">
      <button className="task3-open-btn" onClick={() => setOpen(true)}>
        Open Modal
      </button>
      {open && <Task3Modal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Task3;
