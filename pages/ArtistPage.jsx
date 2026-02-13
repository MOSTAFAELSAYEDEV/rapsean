import { useParams } from 'react-router-dom';
import ArtistTemplate from '../components/ArtistTemplate';
import { getArtistById } from '../data/artists';

export default function ArtistPage() {
  const { id } = useParams();
  const profile = getArtistById(id);

  return <ArtistTemplate profile={profile} fallbackName={`Artist #${id}`} />;
}


