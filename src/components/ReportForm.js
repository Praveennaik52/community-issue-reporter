import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { addIssue } from "../utils/storage";

export default function ReportForm({ onSaved }) {
    const [form, setForm] = useState({
        title: "",
        description: "",
        category: "Road",
        latitude: "",
        longitude: "",
        image: ""
    });

    function handleChange(e) {
        const { name, value, files } = e.target;
        if (name === "image" && files && files[0]) {
            const reader = new FileReader();
            reader.onloadend = () => setForm(f => ({ ...f, image: reader.result }));
            reader.readAsDataURL(files[0]);
        } else {
            setForm(f => ({ ...f, [name]: value }));
        }
    }

    function useMyLocation() {
        if (!navigator.geolocation) return alert("Geolocation not supported.");
        navigator.geolocation.getCurrentPosition(
            (pos) => setForm(f => ({ ...f, latitude: pos.coords.latitude, longitude: pos.coords.longitude })),
            () => alert("Allow location access or enter coordinates manually.")
        );
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!form.latitude || !form.longitude) return alert("Please provide location or use 'Use My Location'.");
        const issue = {
            id: uuidv4(),
            title: form.title || "Untitled",
            description: form.description || "",
            category: form.category,
            latitude: parseFloat(form.latitude),
            longitude: parseFloat(form.longitude),
            image: form.image || "",
            status: "Open",
            createdAt: new Date().toISOString()
        };
        addIssue(issue);
        setForm({ title: "", description: "", category: "Road", latitude: "", longitude: "", image: "" });
        if (onSaved) onSaved(); // parent can refresh
        alert("Issue reported.");
    }

    return (
        <div className="card">
            <h3>Report an Issue</h3>
            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 8 }}>
                <input name="title" placeholder="Title" value={form.title} onChange={handleChange} className="input" />
                <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} rows="3" />
                <select name="category" value={form.category} onChange={handleChange}>
                    <option>Road</option>
                    <option>Garbage</option>
                    <option>Water</option>
                    <option>Electricity</option>
                </select>

                <div style={{ display: "flex", gap: 8 }}>
                    <input name="latitude" placeholder="Latitude" value={form.latitude} onChange={handleChange} />
                    <input name="longitude" placeholder="Longitude" value={form.longitude} onChange={handleChange} />
                </div>

                <div style={{ display: "flex", gap: 8 }}>
                    <button type="button" className="button" onClick={useMyLocation}>Use My Location</button>
                    <input type="file" accept="image/*" name="image" onChange={handleChange} />
                </div>

                <div>
                    <button className="btn-primary button" type="submit">Submit Issue</button>
                </div>
            </form>
        </div>
    );
}
