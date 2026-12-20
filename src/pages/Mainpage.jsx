import React from "react";
import Sidebar from "../components/Sidebar";
import Profile from "./Profile";
import "./Mainpage.css";
import Header from "../components/Header";

const Mainpage = () => {
  return (
    <div className="mainpage-container">
      <Sidebar />

      <div className="content-area">
        <Header />
        <div className="main-content">
          <Profile />
        </div>
      </div>
    </div>
  );
};
export default Mainpage;