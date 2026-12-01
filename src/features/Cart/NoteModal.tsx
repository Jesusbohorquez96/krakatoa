import { useEffect, useRef, useState } from 'react';
import { FileText, X } from 'lucide-react';
import { type CartItem } from '@/types';

type NoteModalProps = {
  item: CartItem | null;
  onClose: () => void;
  onSave: (note: string) => void;
};

export function NoteModal({ item, onClose, onSave }: NoteModalProps) {
  const [note, setNote] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setNote(item?.note ?? '');
    if (item) textareaRef.current?.focus();
  }, [item]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave(note);
  };

  return (
    <div className="note-overlay" onClick={onClose}>
      <section
        className="note-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="note-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="note-modal-header">
          <div>
            <span className="panel-subtitle">PERSONALIZA TU PEDIDO</span>
            <h2 id="note-modal-title">Nota para {item.name}</h2>
          </div>
          <button
            className="close-button"
            type="button"
            onClick={onClose}
            aria-label="Cerrar nota"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <label className="note-field">
            <FileText size={17} />
            <span>Indica cualquier cambio para la cocina</span>
            <textarea
              ref={textareaRef}
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Sin cebolla, salsa aparte..."
              rows={4}
              maxLength={250}
            />
          </label>
          <div className="note-modal-actions">
            <button className="button button-ghost" type="button" onClick={onClose}>
              Cancelar
            </button>
            <button className="button button-primary" type="submit">
              Guardar nota
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
