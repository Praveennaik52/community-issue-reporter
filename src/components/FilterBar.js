import React from "react";

export default function FilterBar({ selected, setSelected }) {
    const cats = ["All", "Road", "Garbage", "Water", "Electricity"];
    return (
        <div className="filter-bar">
            {cats.map(cat => (
                <button
                    key={cat}
                    onClick={() => setSelected(cat)}
                    className="button"
                    style={{
                        background: selected === cat ? "#0369a1" : "#e6eef6",
                        color: selected === cat ? "white" : "#0f172a",
                        padding: "8px 10px",
                        borderRadius: 6
                    }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
}
