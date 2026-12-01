import { CheckCircle2, Info, X } from 'lucide-react';

export type ToastMessage = {
  message: string;
  tone?: 'success' | 'info';
};

type ToastProps = {
  toast: ToastMessage | null;
  onDismiss: () => void;
};

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  const Icon = toast.tone === 'info' ? Info : CheckCircle2;

  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      <div className={`toast toast-${toast.tone ?? 'success'}`} role="status">
        <Icon size={20} />
        <span>{toast.message}</span>
        <button type="button" onClick={onDismiss} aria-label="Cerrar aviso">
          <X size={17} />
        </button>
      </div>
    </div>
  );
}
