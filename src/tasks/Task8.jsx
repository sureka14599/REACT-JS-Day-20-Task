import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task8.css";

const Task8FormModal = ({ onClose, onSubmit }) => {
  const [name, setName] = useState("");
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(name);
    onClose();
  };

  const node = (
    <div className="task8-backdrop">
      <form className="task8-modal" onSubmit={handleSubmit}>
        <h3 className="task8-title">Portal Form</h3>
        <label className="task8-label">
          Name
          <input
            className="task8-input"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Type your name"
          />
        </label>
        <div className="task8-actions">
          <button type="button" className="task8-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="task8-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );

  return createPortal(node, portalRoot);
};

const Task8 = () => {
  const [lastName, setLastName] = useState("");
  const [open, setOpen] = useState(false);

  const handleSubmit = (value) => {
    setLastName(value);
  };

  return (
    <div className="task8">
      <button className="task8-open" onClick={() => setOpen(true)}>
        Open Portal Form
      </button>

      {open && (
        <Task8FormModal
          onClose={() => setOpen(false)}
          onSubmit={handleSubmit}
        />
      )}

      {lastName && (
        <p className="task8-result">
          Last submitted name: <span>{lastName}</span>
        </p>
      )}
    </div>
  );
};

export default Task8;
