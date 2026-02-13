import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function ElJokerPage() {
  const profile = getArtistBySlug('el-joker');
  return <ArtistTemplate profile={profile} fallbackName="El Joker" />;
}

