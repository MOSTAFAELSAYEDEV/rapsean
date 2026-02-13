import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function AbyusifPage() {
  const profile = getArtistBySlug('abyusif');
  return <ArtistTemplate profile={profile} fallbackName="Abyusif" />;
}

