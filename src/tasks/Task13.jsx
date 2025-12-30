import React from "react";
import { createPortal } from "react-dom";
import "../styles/task13.css";

const withPortal = (Component, containerId = "portal-root") => {
  return function PortalWrapped(props) {
    const container = document.getElementById(containerId) || document.body;
    return createPortal(<Component {...props} />, container);
  };
};

const SimpleBadge = ({ text }) => {
  return <div className="task13-badge">{text}</div>;
};

const SimpleBadgeInPortal = withPortal(SimpleBadge);

const Task13 = () => {
  return (
    <div className="task13">
      <p className="task13-text">
        This task wraps a badge component with portal behaviour using a small
        HOC.
      </p>
      <SimpleBadgeInPortal text="HOC Portal Badge" />
    </div>
  );
};

export default Task13;
