import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function SadatPage() {
  const profile = getArtistBySlug('sadat');
  return <ArtistTemplate profile={profile} fallbackName="SADAT" />;
}

