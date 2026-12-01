import { useState } from 'react';
import { type OrderType } from '@/types';
import { getTableFromUrl } from '@/utils/url';

export function useOrderForm() {
  const tableFromUrl = getTableFromUrl();
  const orderType: OrderType = tableFromUrl ? 'mesa' : 'domicilio';
  const tableNumber = tableFromUrl;
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');

  const resetForm = () => {
    setCustomerName('');
    setCustomerPhone('');
    setAddress('');
    setNotes('');
  };

  return {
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
    resetForm,
    tableFromUrl,
  };
}
