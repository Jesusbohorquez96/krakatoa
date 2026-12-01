import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { type OrderType } from '@/types';
import {
  activateTableSession,
  clearActiveTableSession,
  getActiveTableSession,
  getTableFromSearch,
  TABLE_SESSION_DURATION_MS,
  type TableSession,
} from '@/utils/url';

const CUSTOMER_DETAILS_STORAGE_KEY = 'krakatoa_customer_details';

type CustomerDetails = {
  customerName: string;
  customerPhone: string;
  address: string;
};

const emptyCustomerDetails: CustomerDetails = {
  customerName: '',
  customerPhone: '',
  address: '',
};

function getSavedCustomerDetails(): CustomerDetails {
  try {
    const savedDetails = window.localStorage.getItem(CUSTOMER_DETAILS_STORAGE_KEY);
    if (!savedDetails) return emptyCustomerDetails;

    const details = JSON.parse(savedDetails) as Partial<CustomerDetails>;
    return {
      customerName: typeof details.customerName === 'string' ? details.customerName : '',
      customerPhone: typeof details.customerPhone === 'string' ? details.customerPhone : '',
      address: typeof details.address === 'string' ? details.address : '',
    };
  } catch {
    return emptyCustomerDetails;
  }
}

export function useOrderForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const [savedCustomerDetails] = useState<CustomerDetails>(getSavedCustomerDetails);
  const [tableSession, setTableSession] = useState<TableSession | null>(() => {
    const scannedTable = getTableFromSearch(window.location.search);

    return scannedTable
      ? {
          tableNumber: scannedTable,
          expiresAt: Date.now() + TABLE_SESSION_DURATION_MS,
        }
      : getActiveTableSession();
  });
  const [customerName, setCustomerName] = useState(savedCustomerDetails.customerName);
  const [customerPhone, setCustomerPhone] = useState(savedCustomerDetails.customerPhone);
  const [address, setAddress] = useState(savedCustomerDetails.address);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    const scannedTable = getTableFromSearch(location.search);
    if (!scannedTable) return;

    setTableSession(activateTableSession(scannedTable));
    navigate(
      { pathname: location.pathname, search: '', hash: location.hash },
      { replace: true },
    );
  }, [location.hash, location.pathname, location.search, navigate]);

  useEffect(() => {
    if (!tableSession) return;

    const remainingTime = tableSession.expiresAt - Date.now();
    if (remainingTime <= 0) {
      clearActiveTableSession();
      setTableSession(null);
      return;
    }

    const timeout = window.setTimeout(() => {
      clearActiveTableSession();
      setTableSession(null);
    }, remainingTime);

    return () => window.clearTimeout(timeout);
  }, [tableSession]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CUSTOMER_DETAILS_STORAGE_KEY,
        JSON.stringify({ customerName, customerPhone, address }),
      );
    } catch {
      // El pedido sigue funcionando aunque el navegador bloquee el almacenamiento local.
    }
  }, [address, customerName, customerPhone]);

  const tableNumber = tableSession?.tableNumber ?? '';
  const orderType: OrderType = tableNumber ? 'mesa' : 'domicilio';

  const resetForm = () => {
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
    tableFromUrl: tableNumber,
  };
}
