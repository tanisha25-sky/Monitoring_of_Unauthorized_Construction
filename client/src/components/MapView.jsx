import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from 'react-leaflet';
import L from 'leaflet';

// fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:       'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:     'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const colors = { high: '#dc2626', medium: '#f59e0b', low: '#16a34a' };

export default function MapView({ points = [], center = [28.6139, 77.2090], zoom = 11, height = 420 }) {
  return (
    <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800" style={{ height }}>
      <MapContainer center={center} zoom={zoom} style={{ height: '100%', width: '100%' }}>
        <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {points.map((p, i) => (
          <CircleMarker key={i} center={[p.lat, p.lng]} radius={10}
            pathOptions={{ color: colors[p.risk] || '#1e6fe0', fillOpacity: 0.7 }}>
            <Popup>
              <div className="text-sm">
                <b>{p.name || p.zone}</b><br />
                Risk: {p.risk || 'n/a'}<br />
                {p.description}
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>
    </div>
  );
}
