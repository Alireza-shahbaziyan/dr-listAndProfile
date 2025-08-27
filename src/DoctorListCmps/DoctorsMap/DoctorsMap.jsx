import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useDoctorsData } from '@/hooks/useDoctorsData';

const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const DoctorsMap = () => {
  const defaultPosition = [35.7219, 51.3347];
  const {doctors} = useDoctorsData();

  return (
    <div className="h-auto w-1/2 ">
      <MapContainer
        center={defaultPosition}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        className="z-50 "
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {doctors.map((doctor) => {
          const position = doctor.addresses?.[0]?.coordinates || defaultPosition;
          return (
            <Marker
              key={doctor.slug}
              position={position}
              icon={customIcon}
            >
              <Popup>
                <div className="text-right">
                  <h3 className="font-bold">{doctor.full_name}</h3>
                  <p className="text-sm">{doctor.addresses?.[0]?.address || 'آدرس نامشخص'}</p>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      <style jsx global>{`
        .leaflet-control-attribution {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default DoctorsMap;