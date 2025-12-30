import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task4.css";

const Task4Chip = () => {
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const chip = (
    <div className="task4-chip-portal">
      Styled only by <code>task4.css</code>
    </div>
  );

  return createPortal(chip, portalRoot);
};

const Task4 = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="task4">
      <p className="task4-text">
        Toggle a chip styled independently from this card.
      </p>
      <button className="task4-btn" onClick={() => setShow((v) => !v)}>
        {show ? "Hide" : "Show"} Chip
      </button>
      {show && <Task4Chip />}
    </div>
  );
};

export default Task4;
