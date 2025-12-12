import React from "react";
import "./Topbar.css"; // separate CSS file

const TopBar = () => {
  return (
    <div className="topbar">
      {/* Left section - Logo + College Name */}
      <div className="topbar-left">
        <img src="./src/assets/vvs-logo.jpg" alt="College Logo" className="college-logo" />
        <span className="college-name">Rao Bahadhur Y Mahabaleshwarappa Engineering College </span>
      </div>

      {/* Right section - 4 circle images */}
      <div className="topbar-right">
        <img src="./src/assets/100years logo.jpg" alt="img1" className="circle-img" />
        <img src="./src/assets/NAAC-A-Logo.jpg" alt="img2" className="circle-img" />
        <img src="./src/assets/NBA-Banner.jpg" alt="img3" className="circle-img" />
        <img src="./src/assets/rao-bahadur.png" alt="img4" className="circle-img" />
      </div>
    </div>
  );
};

export default TopBar;
