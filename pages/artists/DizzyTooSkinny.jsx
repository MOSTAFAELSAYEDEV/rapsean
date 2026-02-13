import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function DizzyTooSkinnyPage() {
  const profile = getArtistBySlug('dizzytooskinny');
  return <ArtistTemplate profile={profile} fallbackName="DizzyTooSkinny" />;
}

