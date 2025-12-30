import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../styles/task12.css";

const Task12PortalInput = ({ onReady }) => {
  const inputRef = useRef(null);
  const portalRoot = document.getElementById("portal-root");
  if (!portalRoot) return null;

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      onReady(inputRef.current);
    }
  }, [onReady]);

  const node = (
    <div className="task12-box">
      <input
        ref={inputRef}
        className="task12-input"
        placeholder="Focused via useRef inside portal"
      />
    </div>
  );

  return createPortal(node, portalRoot);
};

const Task12 = () => {
  const [tagName, setTagName] = useState("");

  return (
    <div className="task12">
      <Task12PortalInput onReady={(node) => setTagName(node.tagName)} />
      {tagName && (
        <p className="task12-info">
          useRef points to DOM node: <span>{tagName}</span>
        </p>
      )}
    </div>
  );
};

export default Task12;
