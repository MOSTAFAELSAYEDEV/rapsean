import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function MondPage() {
  const profile = getArtistBySlug('mond');
  return <ArtistTemplate profile={profile} fallbackName="Mond" />;
}

