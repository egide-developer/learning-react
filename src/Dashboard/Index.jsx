// src/components/Dashboard.js
import React, { useContext } from "react";
import { UserContext } from "../StateManagement/ContextApi";

export default function Dashboard() {
    const { user, updateUser } = useContext(UserContext);
    updateUser({ name:"ufhcdir" });

    return (
        <div style={{ marginTop: 20 }}>
            <h3>Dashboard</h3>
            <p>My name is {user.name}</p>
            <p>Access level: {user.role === "admin" ? "Full" : "Limited"}</p>
        </div>
    );
}
