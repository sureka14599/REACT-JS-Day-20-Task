import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task6.css";

const Task6Modal = ({ onClose }) => {
  const modalRef = useRef(null);
  const portalRoot = document.getElementById("portal-root");

  useEffect(() => {
    const handleClick = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onClose]);

  if (!portalRoot) return null;

  const content = (
    <div className="task6-backdrop">
      <div ref={modalRef} className="task6-modal">
        <h3 className="task6-title">Click outside to close</h3>
        <p className="task6-body">
          Click anywhere outside this box, and the modal will close.
        </p>
      </div>
    </div>
  );

  return createPortal(content, portalRoot);
};

const Task6 = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="task6">
      <button className="task6-btn" onClick={() => setOpen(true)}>
        Open Click-outside Modal
      </button>
      {open && <Task6Modal onClose={() => setOpen(false)} />}
    </div>
  );
};

export default Task6;
