import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function WegzPage() {
  const profile = getArtistBySlug('wegz');
  return <ArtistTemplate profile={profile} fallbackName="Wegz" />;
}

