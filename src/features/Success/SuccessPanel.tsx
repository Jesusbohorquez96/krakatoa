import { ArrowRight, Check } from 'lucide-react';
import { type SavedOrder } from '@/types';

type SuccessPanelProps = {
  savedOrder: SavedOrder | null;
  onClose: () => void;
  onSend: () => void;
};

export function SuccessPanel({ savedOrder, onClose, onSend }: SuccessPanelProps) {
  if (!savedOrder) return null;

  return (
    <div className="overlay success-overlay">
      <section className="success-panel">
        <div className="success-icon">
          <Check size={28} />
        </div>
        <span className="panel-kicker">PEDIDO LISTO PARA ENVIAR</span>
        <h2>Tu pedido ya está listo.</h2>
        <p>
          Puedes seguir viendo el menú y agregar más productos. Al enviarlo por
          WhatsApp, quedará guardado en el historial de este dispositivo.
        </p>
        <a
          className="button button-primary full-width"
          href={savedOrder.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          onClick={onSend}
        >
          Enviar por WhatsApp <ArrowRight size={17} />
        </a>
        <button className="button button-ghost full-width" onClick={onClose}>
          Seguir viendo el menú
        </button>
      </section>
    </div>
  );
}
