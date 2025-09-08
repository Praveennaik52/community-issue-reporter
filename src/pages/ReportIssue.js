import React, { useState } from "react";
import ReportForm from "../components/ReportForm";

export default function ReportIssue() {
    const [tick, setTick] = useState(0);
    return (
        <div className="container">
            <h2 className="small">Report a New Issue</h2>
            <ReportForm onSaved={() => setTick(t => t + 1)} />
            <p className="small" style={{ marginTop: 8 }}>Tip: Use browser location or enter coords manually.</p>
        </div>
    );
}
