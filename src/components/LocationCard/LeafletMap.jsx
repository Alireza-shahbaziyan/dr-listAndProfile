import PropTypes from 'prop-types';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import clsx from 'clsx';

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const LeafletMap = ({ modalSize, setmodalSize, location }) => {
  if (typeof window === 'undefined') return null;

  const hasLocation = location?.lat && location?.lon;
  const position = hasLocation ? [location.lat, location.lon] : [35.6892, 51.3890]; // Tehran fallback

  return (
    <div
      onClick={() => setmodalSize(true)}
      className={clsx(
        "w-full rounded-2xl lg:w-32 overflow-hidden flex-shrink-0 relative transition-all duration-500",
        {
          "h-28": !modalSize,
          "absolute  top-0 left-0 w-full h-screen rounded-none z-50 bg-red-400": modalSize,
        }
      )}
    >
      <MapContainer
        center={position}
        zoom={13}
        style={{ height: "100%", width: "100%" }}
        className="z-50"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution=""
        />
        {hasLocation && <Marker position={position} icon={customIcon} />}
      </MapContainer>
    </div>
  );
};

LeafletMap.propTypes = {
  modalSize: PropTypes.bool,
  setmodalSize: PropTypes.func,
  location: PropTypes.shape({
    lat: PropTypes.number.isRequired,
    lon: PropTypes.number.isRequired,
  }),
};

export default LeafletMap;
