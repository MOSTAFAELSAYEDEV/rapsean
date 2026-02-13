import ArtistTemplate from '../../components/ArtistTemplate';
import { getArtistBySlug } from '../../data/artists';

export default function ShehabElSayedPage() {
  const profile = getArtistBySlug('shehab-elsayed');
  return <ArtistTemplate profile={profile} fallbackName="Shehab ElSayed" />;
}

