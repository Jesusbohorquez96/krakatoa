import { type FormEvent } from 'react';
import { MapPin, Phone } from 'lucide-react';
import { type OrderType } from '@/types';

type CheckoutFormProps = {
  orderType: OrderType;
  customerName: string;
  setCustomerName: (value: string) => void;
  customerPhone: string;
  setCustomerPhone: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  notes: string;
  setNotes: (value: string) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  children?: React.ReactNode;
};

export function CheckoutForm({
  orderType,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  address,
  setAddress,
  notes,
  setNotes,
  onSubmit,
  children,
}: CheckoutFormProps) {
  return (
    <form id="checkout-form" onSubmit={onSubmit}>
      {children}
      {orderType === 'domicilio' && (
        <>
          <label className="field-label">
            Dirección de entrega
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Calle, carrera, número y barrio"
              required
            />
            <MapPin size={17} />
          </label>
          <label className="field-label">
            Teléfono de contacto
            <input
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
              placeholder="Tu número de celular"
              inputMode="tel"
              required
            />
            <Phone size={17} />
          </label>
        </>
      )}
      <label className="field-label">
        ¿A nombre de quién?
        <input
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          placeholder="Tu nombre"
          minLength={2}
          required
        />
      </label>
      <label className="field-label">
        Nota para la cocina <span className="optional">Opcional</span>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Sin cebolla, salsa aparte..."
          rows={2}
        />
      </label>
      <p className="local-details-note">
        Guardamos nombre, teléfono y dirección solo en este dispositivo. Las notas no se guardan.
      </p>
    </form>
  );
}
