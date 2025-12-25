import React, { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

export default function Map({ pickup, delivery }) {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  // Init map once
  useEffect(() => {
    mapRef.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/streets-v11",
      center: [90.4125, 23.8103], // Dhaka
      zoom: 12,
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl());

    return () => mapRef.current.remove();
  }, []);

  // Update markers
  useEffect(() => {
    if (!mapRef.current) return;

    // clear old markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    if (pickup) {
      markersRef.current.push(
        new mapboxgl.Marker({ color: "green" })
          .setLngLat([pickup.lng, pickup.lat])
          .addTo(mapRef.current)
      );
    }

    if (delivery) {
      markersRef.current.push(
        new mapboxgl.Marker({ color: "red" })
          .setLngLat([delivery.lng, delivery.lat])
          .addTo(mapRef.current)
      );

      mapRef.current.flyTo({
        center: [delivery.lng, delivery.lat],
        zoom: 14,
      });
    }
  }, [pickup, delivery]);

  return <div ref={mapContainer} style={{ width: "100%", height: 400 }} />;
}
