import { type FormEvent, useState } from 'react';
import { ArrowRight, CircleAlert, QrCode, X } from 'lucide-react';
import { type CartItem, type OrderType, type SavedOrder } from '@/types';
import { formatPrice } from '@/utils/currency';
import { saveOrder } from '@/data/ordersData';
import {
  generateOrderReference,
  generateWhatsAppMessage,
} from '@/utils/whatsapp';
import { CheckoutForm } from './CheckoutForm';

type CheckoutPanelProps = {
  isOpen: boolean;
  cart: CartItem[];
  cartTotal: number;
  orderType: OrderType;
  tableNumber: string;
  customerName: string;
  setCustomerName: (value: string) => void;
  customerPhone: string;
  setCustomerPhone: (value: string) => void;
  address: string;
  setAddress: (value: string) => void;
  notes: string;
  setNotes: (value: string) => void;
  onClose: () => void;
  onSuccess: (order: SavedOrder) => void;
  onClearCart: () => void;
};

export function CheckoutPanel({
  isOpen,
  cart,
  cartTotal,
  orderType,
  tableNumber,
  customerName,
  setCustomerName,
  customerPhone,
  setCustomerPhone,
  address,
  setAddress,
  notes,
  setNotes,
  onClose,
  onSuccess,
  onClearCart,
}: CheckoutPanelProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');

    if (orderType === 'mesa' && !tableNumber) {
      setFormError('No pudimos identificar la mesa desde el código QR.');
      return;
    }
    if (orderType === 'domicilio' && !address.trim()) {
      setFormError('Escribe la dirección donde quieres recibir tu pedido.');
      return;
    }

    setIsSaving(true);
    const reference = generateOrderReference();

    const result = await saveOrder({
      order_kind: orderType,
      table_number: orderType === 'mesa' ? Number(tableNumber) : null,
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim() || null,
      address: address.trim() || null,
      notes: notes.trim() || null,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      total: cartTotal,
    });

    setIsSaving(false);

    if (!result.success) {
      setFormError(
        result.error || 'No pudimos guardar el pedido. Inténtalo de nuevo.'
      );
      return;
    }

    const whatsappUrl = generateWhatsAppMessage({
      reference,
      orderType,
      tableNumber,
      customerName,
      customerPhone,
      address,
      cart,
      cartTotal,
      notes,
    });

    onSuccess({ reference, whatsappUrl });
    onClearCart();
  };

  return (
    <div
      className="overlay checkout-overlay"
      onClick={() => !isSaving && onClose()}
    >
      <section className="checkout-panel" onClick={(e) => e.stopPropagation()}>
        <div className="panel-header">
          <div>
            <span className="panel-subtitle">
              {orderType === 'mesa' ? 'PEDIDO EN MESA' : 'PEDIDO A DOMICILIO'}
            </span>
            <h2>
              {orderType === 'mesa'
                ? `Mesa ${tableNumber}`
                : '¿A dónde lo llevamos?'}
            </h2>
          </div>
          <button
            className="close-button"
            onClick={onClose}
            aria-label="Cerrar formulario"
          >
            <X size={20} />
          </button>
        </div>
        <CheckoutForm
          orderType={orderType}
          customerName={customerName}
          setCustomerName={setCustomerName}
          customerPhone={customerPhone}
          setCustomerPhone={setCustomerPhone}
          address={address}
          setAddress={setAddress}
          notes={notes}
          setNotes={setNotes}
          onSubmit={handleSubmit}
        >
          {orderType === 'mesa' && (
            <div className="table-confirmation">
              <QrCode size={19} />
              <span>
                Tu código QR identifica la <strong>mesa {tableNumber}</strong>.
                <small>Solo necesitamos tu nombre para enviar el pedido.</small>
              </span>
            </div>
          )}
        </CheckoutForm>
        {formError && (
          <div className="form-error">
            <CircleAlert size={16} /> {formError}
          </div>
        )}
        <div className="checkout-summary">
          <span>Total a pagar</span>
          <strong>{formatPrice(cartTotal)}</strong>
        </div>
        <div className="checkout-actions">
          <button
            className="button button-primary full-width"
            type="submit"
            form="checkout-form"
            disabled={isSaving}
          >
            {isSaving ? (
              'Guardando pedido...'
            ) : (
              <>
                Guardar pedido y abrir WhatsApp <ArrowRight size={17} />
              </>
            )}
          </button>
          <p className="privacy-note">
            Tu información solo se usará para preparar y entregar este pedido.
          </p>
        </div>
      </section>
    </div>
  );
}
