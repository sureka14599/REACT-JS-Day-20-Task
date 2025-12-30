import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task10.css";

const Task10TooltipContent = ({ coords, text }) => {
  const tooltipRoot = document.getElementById("tooltip-root");
  if (!tooltipRoot) return null;

  const node = (
    <div
      className="task10-tooltip"
      style={{ left: coords.left, top: coords.top }}
    >
      {text}
    </div>
  );

  return createPortal(node, tooltipRoot);
};

const Task10 = () => {
  const [coords, setCoords] = useState({ left: 0, top: 0 });
  const [visible, setVisible] = useState(false);

  const handleEnter = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setCoords({
      left: rect.left + rect.width / 2,
      top: rect.top - 8,
    });
    setVisible(true);
  };

  const handleLeave = () => {
    setVisible(false);
  };

  return (
    <div className="task10">
      <button
        className="task10-target"
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
      >
        Hover for tooltip
      </button>
      {visible && (
        <Task10TooltipContent
          coords={coords}
          text="Portal tooltip above this button."
        />
      )}
    </div>
  );
};

export default Task10;
