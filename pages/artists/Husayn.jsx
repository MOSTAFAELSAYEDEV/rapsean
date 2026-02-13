import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function HusaynPage() {
  const profile = getArtistBySlug('husayn');
  return <ArtistTemplate profile={profile} fallbackName="Husayn" />;
}

