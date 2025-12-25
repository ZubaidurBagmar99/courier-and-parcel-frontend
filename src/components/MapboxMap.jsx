import React, { useRef, useEffect } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

export default function MapboxMap({ location, height = 220 }) {
  const mapContainer = useRef(null);
  const mapInstance = useRef(null);

  useEffect(() => {
    if (!mapContainer.current || !location) return;

    mapboxgl.accessToken = TOKEN;

    // Initialize map only once
    if (!mapInstance.current) {
      mapInstance.current = new mapboxgl.Map({
        container: mapContainer.current,
        style: "mapbox://styles/mapbox/streets-v11",
        center: [location.lng, location.lat],
        zoom: 13,
      });

      new mapboxgl.Marker({ color: "red" })
        .setLngLat([location.lng, location.lat])
        .addTo(mapInstance.current);
    } else {
      // Update center and marker
      mapInstance.current.setCenter([location.lng, location.lat]);
      // Remove existing marker and add new one
      const existingMarkers = mapContainer.current.querySelectorAll(".mapboxgl-marker");
      existingMarkers.forEach((m) => m.remove());
      new mapboxgl.Marker({ color: "red" })
        .setLngLat([location.lng, location.lat])
        .addTo(mapInstance.current);
    }
  }, [location]);

  return (
    <div
      ref={mapContainer}
      style={{ height, width: "100%", borderRadius: 10, overflow: "hidden" }}
    />
  );
}
