import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function LegeCyPage() {
  const profile = getArtistBySlug('lege-cy');
  return <ArtistTemplate profile={profile} fallbackName="Lege-Cy" />;
}

