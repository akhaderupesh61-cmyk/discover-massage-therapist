
import { MapContainer, TileLayer, useMapEvents, CircleMarker } from "react-leaflet";

function MapClick({ setLatitude, setLongitude }) {
  useMapEvents({
    click(event) {
      setLatitude(event.latlng.lat);
      setLongitude(event.latlng.lng);
    },
  });

  return null;
}

function LocationPicker({ latitude, longitude, setLatitude, setLongitude }) {
  const selectedPosition =
    latitude !== null && longitude !== null
      ? [latitude, longitude]
      : null;

  return (
    <div>
      <p className="text-[#594333] font-medium mb-3">
        Select Your Location on Map
      </p>

      <MapContainer
        center={[19.0760, 72.8777]}
        zoom={11}
        scrollWheelZoom={false}
        className="w-full h-[350px] rounded-xl z-0"
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClick
          setLatitude={setLatitude}
          setLongitude={setLongitude}
        />

        {selectedPosition && (
          <CircleMarker
            center={selectedPosition}
            radius={10}
            pathOptions={{ color: "#A87935", fillOpacity: 0.8 }}
          />
        )}
      </MapContainer>

      <p className="text-sm text-gray-500 mt-2">
        Click on the map to select your service location.
      </p>
    </div>
  );
}

export default LocationPicker;
