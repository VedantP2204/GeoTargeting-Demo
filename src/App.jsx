import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import { NOMINATIM_URL, IP_INFO_URL, IP_INFO_TOKEN } from "./utils/config";
import { countryToContinent } from "./utils/continentMap";


export default function App() {
  const [location, setLocation] = useState("Detecting your location...");
  const [manualLocation, setManualLocation] = useState("");

  // 1. IP-based location (auto on load)
  useEffect(() => {
    axios
      .get(`${IP_INFO_URL}?token=${IP_INFO_TOKEN}`)
      .then((res) => {
        const { city, country } = res.data;
       const code = res.data.country;
       const continent = countryToContinent[code] || "Unknown";
        setLocation(`${city}, ${country},${continent}`);
      })
      .catch(() => setLocation("Unable to detect location"));
  }, []);

  // 2. Geolocation API (GPS)
  const detectLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await fetch(
              `${NOMINATIM_URL}?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await response.json();
            const city =
              data?.address?.city || data?.address?.town || data?.address?.state;
            const country = data?.address?.country;
            const countryCode = data?.address?.country_code?.toUpperCase();

            // Temporary continent mapping (minimal demo)
            const continentMap = {
              IN: "Asia",
              US: "North America",
              GB: "Europe",
              AU: "Oceania",
            };
            const continent = continentMap[countryCode] || "Unknown";

            setLocation(`${city}, ${country}, ${continent}`);
          } catch {
            setLocation("Unable to fetch location");
          }
        },
        () => setLocation("Permission denied")
      );
    } else {
      setLocation("Geolocation not supported");
    }
  };

  // 3. Manual Input
  const handleManualSubmit = () => {
    if (manualLocation.trim() !== "") {
      setLocation(manualLocation);
      setManualLocation("");
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl font-bold mb-4">
          {location
            ? `Hello 👋, you are in ${location}`
            : "Detecting your location..."}
        </h1>

        <div className="flex gap-2 mt-4">
          <button
            onClick={detectLocation}
            className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
          >
            Detect with GPS
          </button>

          <input
            type="text"
            placeholder="Enter city manually"
            value={manualLocation}
            onChange={(e) => setManualLocation(e.target.value)}
            className="border px-3 py-2 rounded"
          />
          <button
            onClick={handleManualSubmit}
            className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
          >
            Set Location
          </button>
        </div>
      </div>
    </div>
  );
}
