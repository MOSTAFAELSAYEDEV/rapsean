import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function ZiadZazaPage() {
  const profile = getArtistBySlug('ziad-zaza');
  return <ArtistTemplate profile={profile} fallbackName="Ziad Zaza" />;
}

