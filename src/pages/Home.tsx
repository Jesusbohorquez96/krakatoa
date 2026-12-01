import { HeroSection, OrderStrip } from '@/features/Hero';
import { LocationMap } from '@/features/Experience';
import { TableBanner } from '@/components/TableBanner';

type HomeProps = {
  tableFromUrl: string;
  onNavigateToMenu: () => void;
};

export function Home({ tableFromUrl, onNavigateToMenu }: HomeProps) {
  return (
    <>
      <HeroSection onScrollToMenu={onNavigateToMenu} />
      <TableBanner tableNumber={tableFromUrl} />
      <OrderStrip />
      <LocationMap />
    </>
  );
}
