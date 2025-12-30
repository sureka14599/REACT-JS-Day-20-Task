import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task11.css";

const Task11Toast = ({ onDone }) => {
  const [visible, setVisible] = useState(true);
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  const handleAnimationEnd = () => {
    if (!visible) {
      onDone();
    }
  };

  const node = (
    <div
      className={`task11-toast ${visible ? "task11-enter" : "task11-exit"}`}
      onAnimationEnd={handleAnimationEnd}
    >
      Animated toast via portal.
    </div>
  );

  return createPortal(node, portalRoot);
};

const Task11 = () => {
  const [show, setShow] = useState(false);

  return (
    <div className="task11">
      <button className="task11-btn" onClick={() => setShow(true)}>
        Show Animated Toast
      </button>
      {show && <Task11Toast onDone={() => setShow(false)} />}
    </div>
  );
};

export default Task11;
