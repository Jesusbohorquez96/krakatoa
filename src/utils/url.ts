export const TABLE_SESSION_DURATION_MS = 150 * 60 * 1000;

const TABLE_QR_PARAMETER = 'm';
const TABLE_SESSION_STORAGE_KEY = 'krakatoa_active_table';

export type TableSession = {
  tableNumber: string;
  expiresAt: number;
};

function isValidTableNumber(value: string | null): value is string {
  return Boolean(value && /^(?:[1-9]|[1-9]\d)$/.test(value));
}

function decodeTableToken(value: string | null): string {
  if (!value) return '';

  try {
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '=');
    const decoded = window.atob(padded);
    const match = /^krakatoa:mesa:([1-9]\d?)$/.exec(decoded);

    return match?.[1] ?? '';
  } catch {
    return '';
  }
}

export function getTableFromSearch(search: string): string {
  const parameters = new URLSearchParams(search);
  const decodedTable = decodeTableToken(parameters.get(TABLE_QR_PARAMETER));

  if (decodedTable) return decodedTable;

  // Mantiene operativos los QR impresos antes de la migración al token codificado.
  const legacyTable = parameters.get('mesa');
  return isValidTableNumber(legacyTable) ? legacyTable : '';
}

export function getActiveTableSession(): TableSession | null {
  try {
    const serializedSession = window.localStorage.getItem(TABLE_SESSION_STORAGE_KEY);
    if (!serializedSession) return null;

    const session = JSON.parse(serializedSession) as TableSession;
    if (!isValidTableNumber(session.tableNumber) || session.expiresAt <= Date.now()) {
      window.localStorage.removeItem(TABLE_SESSION_STORAGE_KEY);
      return null;
    }

    return session;
  } catch {
    return null;
  }
}

export function activateTableSession(tableNumber: string): TableSession {
  const session = {
    tableNumber,
    expiresAt: Date.now() + TABLE_SESSION_DURATION_MS,
  };

  try {
    window.localStorage.setItem(TABLE_SESSION_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // El pedido sigue funcionando durante la visita, aunque el navegador bloquee el almacenamiento.
  }

  return session;
}

export function clearActiveTableSession(): void {
  try {
    window.localStorage.removeItem(TABLE_SESSION_STORAGE_KEY);
  } catch {
    // No hay acción adicional necesaria cuando el almacenamiento no está disponible.
  }
}

export function scrollToElement(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}
