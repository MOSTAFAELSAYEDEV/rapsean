import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function MousvPage() {
  const profile = getArtistBySlug('mousv');
  return <ArtistTemplate profile={profile} fallbackName="Mousv" />;
}

