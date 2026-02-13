import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function ShahynPage() {
  const profile = getArtistBySlug('shahyn');
  return <ArtistTemplate profile={profile} fallbackName="Shahyn" />;
}

