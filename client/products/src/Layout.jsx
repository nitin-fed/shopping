import React from "react";
import { Outlet } from "react-router-dom"; 
import Navbar from "./Componnets/NavBar";
import "./App.css"

export default function Layout() {
  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Outlet />
      </div>
    </>
  );
}