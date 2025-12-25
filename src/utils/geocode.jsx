// import axios from "axios";

// const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

// export async function geocodeAddress(address) {
//   if (!address || address.length < 5) return null;

//   const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
//     address
//   )}.json`;

//   try {
//     const res = await axios.get(url, {
//       params: {
//         access_token: TOKEN,
//         limit: 1,
//         country: "BD",
//       },
//     });

//     if (!res.data.features.length) return null;

//     const [lng, lat] = res.data.features[0].center;
//     return { lat, lng };
//   } catch (err) {
//     console.error("Geocoding failed", err);
//     return null;
//   }
// }

export const geocodeAddress = async (address) => {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
    );
    const data = await res.json();
    if (!data.length) return null;

    return {
      lat: Number(data[0].lat),
      lng: Number(data[0].lon),
    };
  } catch {
    return null;
  }
};
