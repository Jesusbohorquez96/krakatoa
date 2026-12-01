import { useEffect, useRef } from 'react';
import { CalendarDays, ExternalLink, X } from 'lucide-react';

const FESTIVAL_URL = 'https://festtame.com';

type FestivalModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function FestivalModal({ isOpen, onClose }: FestivalModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="festival-overlay" onClick={onClose}>
      <section
        className="festival-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="festival-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="close-button festival-close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar anuncio del Pollo Fest"
        >
          <X size={20} />
        </button>
        <img
          className="festival-image"
          src="/images/festival/pollo-fest-hot-chicken.png"
          alt="Hot Chicken de Krakatoa participante en Pollo Fest Tame por $22.000"
        />
        <div className="festival-content">
          <span className="festival-kicker">KRAKATOA EN POLLO FEST TAME</span>
          <h2 id="festival-modal-title">Conoce nuestra Hot Chicken</h2>
          <p>
            Disponible en el festival del 26 de noviembre al 7 de diciembre.
          </p>
          <div className="festival-date">
            <CalendarDays size={16} />
            <span>26 NOV — 7 DIC</span>
          </div>
          <a
            className="button button-primary festival-link"
            href={FESTIVAL_URL}
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
          >
            Ver festival <ExternalLink size={16} />
          </a>
          <button className="festival-dismiss" type="button" onClick={onClose}>
            Ahora no, gracias
          </button>
        </div>
      </section>
    </div>
  );
}
