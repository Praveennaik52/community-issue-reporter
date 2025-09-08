import React, { useEffect, useState } from "react";
import { loadIssues, updateIssueStatus, deleteIssue } from "../utils/storage";

export default function MyIssues() {
    const [issues, setIssues] = useState([]);

    useEffect(() => setIssues(loadIssues()), []);

    function handleStatus(id, status) {
        updateIssueStatus(id, status);
        setIssues(loadIssues());
    }

    function handleDelete(id) {
        if (!window.confirm("Delete this issue?")) return;
        deleteIssue(id);
        setIssues(loadIssues());
    }

    return (
        <div className="container">
            <h2 className="small">My Reported Issues</h2>
            <div style={{ display: "grid", gap: 12, marginTop: 8 }}>
                {issues.length === 0 && <div className="card small">No issues reported yet.</div>}
                {issues.map(i => (
                    <div key={i.id} className="card">
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div>
                                <strong>{i.title}</strong> <div className="small">{new Date(i.createdAt).toLocaleString()}</div>
                                <div className="small">Category: {i.category}</div>
                                <div style={{ marginTop: 8 }}>{i.description}</div>
                                {i.image && <img src={i.image} alt="issue" className="issue-img" />}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                                <select value={i.status} onChange={(e) => handleStatus(i.id, e.target.value)}>
                                    <option>Open</option>
                                    <option>In Progress</option>
                                    <option>Resolved</option>
                                </select>
                                <button className="button" onClick={() => handleDelete(i.id)}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
