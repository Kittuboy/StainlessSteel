import React from "react";
import "./StainlessTopBar.css";

const StainlessTopBar = () => {
  return (
    <div className="steel-topbar">
      <div className="steel-title">SS 304 Sheet</div>
      <div className="steel-nav">
        <span className="active">Overview</span>
        <span>Gallery</span>
        <span>Specification</span>
      </div>
      <button className="quote-btn">Get Quote</button>
    </div>
  );
};

export default StainlessTopBar;
