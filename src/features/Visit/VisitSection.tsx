import { ArrowRight, Clock3, Facebook, Instagram, MapPin, MessageCircle } from 'lucide-react';

type VisitSectionProps = {
  onScrollToMenu: () => void;
};

export function VisitSection({ onScrollToMenu }: VisitSectionProps) {
  return (
    <section className="visit-section" id="ubicacion">
      <div>
        <div className="eyebrow">
          <span /> Encuéntranos
        </div>
        <h2>
          Ven a sentir
          <br />
          <em>el calor.</em>
        </h2>
      </div>
      <div className="visit-details">
        <div className="visit-info-card">
          <MapPin size={20} />
          <div>
            <strong>Calle 13 Bis #31-7</strong>
            <span>Tame, Arauca</span>
          </div>
        </div>

        <div className="visit-info-card">
          <Clock3 size={20} />
          <div>
            <strong>Lunes a domingo</strong>
            <span>5:00 p. m. — 11:00 p. m.</span>
          </div>
        </div>

        <div className="social-links">
          <a 
            href="https://wa.me/573208561344" 
            target="_blank" 
            rel="noreferrer"
            className="social-link whatsapp"
          >
            <MessageCircle size={18} />
            <span>WhatsApp</span>
          </a>
          <a 
            href="https://www.instagram.com/krakatoaparrilla/" 
            target="_blank" 
            rel="noreferrer"
            className="social-link instagram"
          >
            <Instagram size={18} />
            <span>Instagram</span>
          </a>
          <a
            href="https://www.facebook.com/krakatoaparrilla"
            target="_blank"
            rel="noreferrer"
            className="social-link facebook"
          >
            <Facebook size={18} />
            <span>Facebook</span>
          </a>
        </div>

        <button className="button button-outline" onClick={onScrollToMenu}>
          Pedir ahora <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
