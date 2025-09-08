import L from "leaflet";

const COLORS = {
    Road: "FF4D4F",       // red
    Garbage: "28A745",    // green
    Water: "1888FF",      // blue
    Electricity: "FFA500" // orange
};

export function getCategoryIcon(category) {
    const hex = COLORS[category] || "9CA3AF"; // fallback gray
    const url = `https://chart.googleapis.com/chart?chst=d_map_pin_letter&chld=%E2%80%A2|${hex}`;
    return L.icon({
        iconUrl: url,
        iconSize: [30, 46],
        iconAnchor: [15, 46],
        popupAnchor: [0, -42],
    });
}
