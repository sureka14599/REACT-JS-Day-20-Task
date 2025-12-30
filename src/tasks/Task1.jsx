import React from "react";
import "../styles/task1.css";

const Task1 = () => {
  return (
    <div className="task1">
      <p className="task1-text">
        React Portals let a component render its children into a different DOM
        node, outside the parent element, while still behaving as part of the
        same React tree.
      </p>
      <p className="task1-text">
        They are used for UI elements like modals, dialogs, dropdowns, and
        tooltips that must visually break out of their container.
      </p>
    </div>
  );
};

export default Task1;
