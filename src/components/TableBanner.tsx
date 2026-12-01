import { QrCode } from 'lucide-react';

type TableBannerProps = {
  tableNumber: string;
};

export function TableBanner({ tableNumber }: TableBannerProps) {
  if (!tableNumber) return null;

  return (
    <div className="table-banner">
      <QrCode size={17} /> Estás pidiendo desde la{' '}
      <strong>mesa {tableNumber}</strong>
    </div>
  );
}
