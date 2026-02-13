import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function YoungJoPage() {
  const profile = getArtistBySlug('young-jo');
  return <ArtistTemplate profile={profile} fallbackName="YOUNG JO" />;
}

