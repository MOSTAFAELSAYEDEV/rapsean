import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function AboElAnwarPage() {
  const profile = getArtistBySlug('abo-el-anwar');
  return <ArtistTemplate profile={profile} fallbackName="Abo El Anwar" />;
}

