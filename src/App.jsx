import { useEffect , useState } from "react";
import axios from "axios";
import Navbar from "./components/Navbar";
import {  IP_INFO_URL, IP_INFO_TOKEN, NOMINATIM_URL } from "./utils/config";

export default function App() {
  const [location, setLocation] = useState("");
  const [manualLocation, setManualLocation] = useState("");

  // 1. IP-based location
  useEffect(() => {
    axios
      .get(`${IP_INFO_URL}?token=${IP_INFO_TOKEN}`)
      .then((res) => {
        if (res.data.city) setLocation(res.data.city);
      })
      .catch(() => setLocation("Unknown"));
  }, []);

  // 2. Geolocation API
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
            setLocation(
              data?.address?.city ||
                data?.address?.town ||
                data?.address?.state ||
                "your area"
            );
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
            ? `Hello, you are in ${location}`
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
