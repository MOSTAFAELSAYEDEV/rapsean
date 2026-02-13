import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function KarimEnzoPage() {
  const profile = getArtistBySlug('karim-enzo');
  return <ArtistTemplate profile={profile} fallbackName="Karim Enzo" />;
}

