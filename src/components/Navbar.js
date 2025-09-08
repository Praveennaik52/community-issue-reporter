import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <div className="header">
            <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h1>🌍 Community Problem Reporter</h1>
                <div style={{ display: "flex", gap: 12 }}>
                    <Link to="/" style={{ color: "white", textDecoration: "none" }}>Home</Link>
                    <Link to="/report" style={{ color: "white", textDecoration: "none" }}>Report</Link>
                    <Link to="/my-issues" style={{ color: "white", textDecoration: "none" }}>My Issues</Link>
                </div>
            </div>
        </div>
    );
}
