import React from "react";
import "react-modern-drawer/dist/index.css";
import ContentHome from "./ContentHome";
import NavBar from "./NavBar";
function NavbarHome() {
  return (
    <div className="">
      <NavBar />
      <ContentHome />
    </div>
  );
}

export default NavbarHome;
