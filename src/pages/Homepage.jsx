import React from "react";
import { Outlet, NavLink } from "react-router-dom";

const Homepage = () => {
  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "20px" }}>
        Welcome to My HomePage
      </h2>

      <nav
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <NavLink
          to="/"
          style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "#aaa" : "#a33",
            backgroundColor: isActive ? "#333" : "transparent",
            padding: "5px 10px",
            borderRadius: "5px",
          })}
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/settings"
          style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "#aaa" : "#a33",
            backgroundColor: isActive ? "#333" : "transparent",
            padding: "5px 10px",
            borderRadius: "5px",
          })}
        >
          Settings
        </NavLink>
        <NavLink
          to="/lists"
          style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "#aaa" : "#a33",
            backgroundColor: isActive ? "#333" : "transparent",
            padding: "5px 10px",
            borderRadius: "5px",
          })}
        >
          Lists
        </NavLink>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default Homepage;
