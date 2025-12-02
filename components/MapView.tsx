import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

interface MapViewProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  onLocationSelect?: (lat: number, lng: number) => void;
  interactive?: boolean;
  markers?: Array<{ lat: number; lng: number; popup?: string }>;
}

export function MapView({
  latitude,
  longitude,
  zoom = 15,
  onLocationSelect,
  interactive = false,
  markers = []
}: MapViewProps) {
  // Create OpenStreetMap static image URL
  const mapImageUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.01},${latitude - 0.01},${longitude + 0.01},${latitude + 0.01}&layer=mapnik&marker=${latitude},${longitude}`;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden border border-gray-300 bg-gray-100 relative">
      {/* Map iframe */}
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={mapImageUrl}
        style={{ border: 0 }}
        title="Map Location"
        className="w-full h-full"
      />
      
      {/* Location info overlay */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-700">
          <MapPin size={16} className="text-[#0038A8]" />
          <span className="font-medium">
            {latitude.toFixed(6)}, {longitude.toFixed(6)}
          </span>
        </div>
        
        <a
          href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=${zoom}/${latitude}/${longitude}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-[#0038A8] hover:underline text-sm"
        >
          <Navigation size={14} />
          Open in Maps
        </a>
      </div>
    </div>
  );
}
