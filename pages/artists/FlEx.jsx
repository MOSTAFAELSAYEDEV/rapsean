import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function FlExPage() {
  const profile = getArtistBySlug('fl-ex');
  return <ArtistTemplate profile={profile} fallbackName="FL EX" />;
}

