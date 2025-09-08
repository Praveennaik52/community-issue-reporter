import React, { useState } from "react";
import FilterBar from "../components/FilterBar";
import MapView from "../components/MapView";

export default function Home() {
    const [selected, setSelected] = useState("All");

    return (
        <div className="container">
            <h2 className="small">Reported Issues</h2>
            <FilterBar selected={selected} setSelected={setSelected} />
            <div className="card">
                <MapView selectedCategory={selected} />
            </div>
        </div>
    );
}
