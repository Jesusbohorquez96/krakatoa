import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { type MenuItem } from '@/types';

type ProductImageModalProps = {
  item: MenuItem | null;
  onClose: () => void;
};

export function ProductImageModal({ item, onClose }: ProductImageModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item?.image) return null;

  return (
    <div className="product-image-overlay" onClick={onClose}>
      <section
        className="product-image-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-image-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          className="close-button product-image-close"
          type="button"
          onClick={onClose}
          aria-label={`Cerrar foto de ${item.name}`}
        >
          <X size={21} />
        </button>
        <div className="product-image-stage">
          <img src={item.image} alt={item.name} />
        </div>
        <div className="product-image-caption">
          <span>{item.label}</span>
          <h2 id="product-image-modal-title">{item.name}</h2>
        </div>
      </section>
    </div>
  );
}
