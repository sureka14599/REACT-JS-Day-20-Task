import React from "react";
import { createPortal } from "react-dom";
import "../styles/task2.css";

const Task2PortalContent = () => {
  return (
    <div className="task2-portal-box">
      <span className="task2-label">Task2 Portal:</span>
      <span>This message is rendered outside the main root.</span>
    </div>
  );
};

const Task2 = () => {
  const portalRoot = document.getElementById("portal-root");

  return (
    <div className="task2">
      <p className="task2-info">
        Open DevTools &gt; Elements and see a box inside <code>#portal-root</code>.
      </p>
      {portalRoot &&
        createPortal(<Task2PortalContent />, portalRoot)}
    </div>
  );
};

export default Task2;
