import { useEffect, useState } from 'react';
import api from '../utils/api';
import MapView from '../components/MapView';

export default function AreaMap() {
  const [points, setPoints] = useState([]);
  useEffect(() => {
    Promise.all([api.get('/locations'), api.get('/reports')]).then(([l, r]) => {
      const pts = [
        ...l.data.map(x => ({ lat: x.lat, lng: x.lng, name: x.name, risk: x.riskLevel })),
        ...r.data.filter(x => x.coordinates?.lat).map(x => ({
          lat: x.coordinates.lat, lng: x.coordinates.lng,
          name: `${x.zone} · ${x.ward}`, risk: x.risk, description: x.description,
        })),
      ];
      setPoints(pts);
    }).catch(()=>{});
  }, []);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Area-wise Monitoring Map</h1>
      <MapView points={points} height={520} />
    </div>
  );
}
