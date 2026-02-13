import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function KarimOsamaPage() {
  const profile = getArtistBySlug('karim-osama');
  return <ArtistTemplate profile={profile} fallbackName="Karim Osama" />;
}

