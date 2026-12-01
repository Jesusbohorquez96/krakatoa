import { ArrowRight, Check } from 'lucide-react';
import { type SavedOrder } from '@/types';

type SuccessPanelProps = {
  savedOrder: SavedOrder | null;
  onClose: () => void;
};

export function SuccessPanel({ savedOrder, onClose }: SuccessPanelProps) {
  if (!savedOrder) return null;

  return (
    <div className="overlay success-overlay">
      <section className="success-panel">
        <div className="success-icon">
          <Check size={28} />
        </div>
        <span className="panel-kicker">PEDIDO RECIBIDO</span>
        <h2>El fuego ya está encendido.</h2>
        <p>
          Tu pedido <strong>{savedOrder.reference}</strong> quedó guardado.
          Ahora envíanos el detalle por WhatsApp para confirmarlo.
        </p>
        <a
          className="button button-primary full-width"
          href={savedOrder.whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Abrir WhatsApp <ArrowRight size={17} />
        </a>
        <button className="button button-ghost full-width" onClick={onClose}>
          Seguir viendo el menú
        </button>
      </section>
    </div>
  );
}
