import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function TultePage() {
  const profile = getArtistBySlug('tulte');
  return <ArtistTemplate profile={profile} fallbackName="Tulte" />;
}

