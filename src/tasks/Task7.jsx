import React, { useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task7.css";

const InnerPortal = () => {
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const node = (
    <div className="task7-inner">
      Inner portal content nested inside another portal.
    </div>
  );

  return createPortal(node, portalRoot);
};

const OuterPortal = ({ onClose }) => {
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  const node = (
    <div className="task7-outer">
      <div className="task7-outer-card">
        <p className="task7-text">Outer portal</p>
        <InnerPortal />
        <button className="task7-close" onClick={onClose}>
          Close Outer
        </button>
      </div>
    </div>
  );

  return createPortal(node, portalRoot);
};

const Task7 = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="task7">
      <button className="task7-open" onClick={() => setOpen(true)}>
        Show Nested Portals
      </button>
      {open && <OuterPortal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Task7;
