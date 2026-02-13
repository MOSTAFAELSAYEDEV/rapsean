import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function AfrotoPage() {
  const profile = getArtistBySlug('afroto');
  return <ArtistTemplate profile={profile} fallbackName="Afroto" />;
}

