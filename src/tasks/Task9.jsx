import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task9.css";

const Task9Banner = () => {
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const node = (
    <div className="task9-banner">
      Portal A: Top notification using #portal-root.
    </div>
  );

  return createPortal(node, portalRoot);
};

const Task9Tooltip = () => {
  const tooltipRoot = document.getElementById("tooltip-root");
  if (!tooltipRoot) return null;

  const node = (
    <div className="task9-tooltip">
      Portal B: Second portal using #tooltip-root.
    </div>
  );

  return createPortal(node, tooltipRoot);
};

const Task9 = () => {
  const [showA, setShowA] = useState(false);
  const [showB, setShowB] = useState(false);

  return (
    <div className="task9">
      <button className="task9-btn" onClick={() => setShowA((v) => !v)}>
        Toggle Portal A
      </button>
      <button className="task9-btn" onClick={() => setShowB((v) => !v)}>
        Toggle Portal B
      </button>
      {showA && <Task9Banner />}
      {showB && <Task9Tooltip />}
    </div>
  );
};

export default Task9;
