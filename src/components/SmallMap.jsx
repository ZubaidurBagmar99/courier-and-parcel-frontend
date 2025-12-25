import React from "react";

export default function SmallMap({ location }) {
  if (!location) return null;

  return (
    <div
      style={{
        width: "100%",
        height: 220,
        borderRadius: 10,
        overflow: "hidden",
        border: "1px solid #ddd",
      }}
    >
      <iframe
        title="map"
        width="100%"
        height="100%"
        loading="lazy"
        style={{ border: 0 }}
        src={`https://www.google.com/maps?q=${location.lat},${location.lng}&z=14&output=embed`}
      />
    </div>
  );
}
