import { HeroSection }     from '@/components/home/HeroSection';
import { CategoryTiles }   from '@/components/home/CategoryTiles';
import { CollectionFocus } from '@/components/home/CollectionFocus';
import { NewArrivals }     from '@/components/home/NewArrivals';
import { EditorialSection }from '@/components/home/EditorialSection';
import { TrustBar }        from '@/components/home/TrustBar';

export default function HomePage() {
  return (
    <div style={{ animation: 'fadeIn .5s ease both' }}>
      <HeroSection />
      <CategoryTiles />
      <CollectionFocus />
      <NewArrivals />
      <EditorialSection />
      <TrustBar />
    </div>
  );
}
