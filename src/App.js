import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import MyIssues from "./pages/MyIssues";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ paddingTop: 12 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/my-issues" element={<MyIssues />} />
        </Routes>
      </div>
    </Router>
  );
}
