import React, { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { loadIssues } from "../utils/storage";
import { getCategoryIcon } from "../utils/icons";

export default function MapView({ selectedCategory }) {
    useEffect(() => {
        // create map
        const map = L.map("map", { preferCanvas: true }).setView([20.5937, 78.9629], 5);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            attribution: "© OpenStreetMap contributors"
        }).addTo(map);

        const issues = loadIssues();
        issues
            .filter(i => selectedCategory === "All" || i.category === selectedCategory)
            .forEach(issue => {
                if (issue.latitude && issue.longitude) {
                    const marker = L.marker([issue.latitude, issue.longitude], {
                        icon: getCategoryIcon(issue.category)
                    }).addTo(map);

                    const imgHtml = issue.image ? `<div><img src="${issue.image}" style="max-width:160px;border-radius:6px;margin-top:6px;" /></div>` : "";
                    marker.bindPopup(`
            <b>${issue.title}</b><br/>
            ${issue.description}<br/>
            <i>Category: ${issue.category}</i><br/>
            <b>Status:</b> ${issue.status}<br/>
            ${imgHtml}
            <div class="small">Reported: ${new Date(issue.createdAt).toLocaleString()}</div>
          `);
                }
            });

        return () => { map.remove(); };
    }, [selectedCategory]); // rebuild when filter changes

    return <div id="map" className="map-wrapper" />;
}
