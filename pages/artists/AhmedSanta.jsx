import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function AhmedSantaPage() {
  const profile = getArtistBySlug('ahmed-santa');
  return <ArtistTemplate profile={profile} fallbackName="Ahmed Santa" />;
}

