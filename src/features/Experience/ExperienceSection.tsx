import { ExternalLink, MapPin, Navigation } from 'lucide-react';

const directionsUrl =
  'https://www.google.com/maps/dir/?api=1&destination=Calle+13+Bis+%2331-7%2C+Tame%2C+Arauca';

export function LocationMap() {
  return (
    <section className="home-location-section" aria-label="Cómo llegar a Krakatoa">
      <a
        className="experience-map"
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Cómo llegar a Krakatoa en Google Maps"
      >
        <span className="map-street street-one" />
        <span className="map-street street-two" />
        <span className="map-street street-three" />
        <span className="map-route" />
        <span className="map-pin">
          <MapPin size={28} fill="currentColor" />
        </span>
        <span className="map-location">
          <strong>KRAKATOA</strong>
          <small>Calle 13 Bis #31-7 · Tame</small>
        </span>
        <span className="map-cta">
          <Navigation size={16} /> Cómo llegar <ExternalLink size={14} />
        </span>
      </a>
    </section>
  );
}
