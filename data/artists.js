import marwanPablImg from '../assets/img/Marwan Pabl.jpeg';
import wegzImg from '../assets/img/wegz.jpg';
import afrotoImg from '../assets/img/Afroto.jpeg';
import abyusifImg from '../assets/img/Abyusif.jpeg';
import ziadzazaImg from '../assets/img/ziadzaza.jpg';
import legecyImg from '../assets/img/legecy.jpg';
import mousvImg from '../assets/img/mousv.jpg';
import sadatImg from '../assets/img/sadat.jpeg';
import shehabelsayedImg from '../assets/img/shehabelsayed.jpg';
import dizzytooskinnyImg from '../assets/img/MP.jpg';
import ahmedsantaImg from '../assets/img/ahmedsanta.jpg';
import aboelanwarImg from '../assets/img/aboelanwar.jpg';
import karimosamaImg from '../assets/img/karinosama.jpeg';
import mondImg from '../assets/img/mond.jpg';
import shahynImg from '../assets/img/shahynjpg.jpg';
import tulteImg from '../assets/img/tulte.jpg';
import karimenzoImg from '../assets/img/karimenzo.jpg';
import flexImg from '../assets/img/flex.jpg';
import husaynImg from '../assets/img/husayn.jpg';
import eljokerImg from '../assets/img/elJoker.jpg';


const fallbackImages = [
  'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1504593811423-6dd665756598?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
];

const baseArtists = [
  { id: 1, slug: 'marwan-pablo', name: 'Marwan Pablo', city: 'Alexandria', vibe: 'Glitch trap prophet', image: marwanPablImg, palette: 'from-lime-300 via-emerald-400 to-cyan-400' },
  {
    id: 2,
    slug: 'wegz',
    name: 'Wegz',
    city: 'Alexandria',
    vibe: 'Trap storyteller',
    image: wegzImg,
    heroImage: wegzImg,
    imagePosition: 'center 92%',
    heroPosition: 'center 80%',
    palette: 'from-amber-300 via-orange-500 to-rose-500',
  },
  {
    id: 3,
    slug: 'afroto',
    name: 'Afroto',
    city: 'Alexandria',
    vibe: 'Melodic drill romantic',
    image: afrotoImg,
    heroImage: afrotoImg,
    palette: 'from-sky-400 via-indigo-500 to-purple-500',
  },
  {
    id: 4,
    slug: 'abyusif',
    name: 'Abyusif',
    city: 'Cairo',
    vibe: 'Industrial rage poet',
    image: abyusifImg,
    heroImage: abyusifImg,
    palette: 'from-stone-400 via-neutral-600 to-black',
  },
  {
    id: 5,
    slug: 'ziad-zaza',
    name: 'Ziad Zaza',
    city: 'Giza',
    vibe: 'Alt-trap daydreamer',
    image: ziadzazaImg,
    heroImage: ziadzazaImg,
    palette: 'from-emerald-300 via-teal-400 to-cyan-500',
  },
  {
    id: 6,
    slug: 'lege-cy',
    name: 'Lege-Cy',
    city: 'Nasr City',
    vibe: 'Boom-bap archivist',
    image: legecyImg,
    heroImage: legecyImg,
    palette: 'from-amber-200 via-yellow-300 to-lime-300',
  },
  {
    id: 7,
    slug: 'mousv',
    name: 'Mousv',
    city: 'Cairo',
    vibe: 'Spacey wave lord',
    image: mousvImg,
    heroImage: mousvImg,
    palette: 'from-indigo-400 via-purple-500 to-pink-500',
  },
  
  {
    id: 8,
    slug: 'shehab-elsayed',
    name: 'Shehab ElSayed',
    city: 'October City',
    vibe: 'Lo-fi rooftop diarist',
    image: shehabelsayedImg ,
    heroImage: shehabelsayedImg,
    palette: 'from-cyan-300 via-sky-400 to-blue-500',
  },

  {
    id: 9,
    slug: 'sadat',
    name: 'SADAT',
    city: 'Shobra',
    vibe: 'Mahragan general',
    image: sadatImg,
    heroImage: sadatImg,
    palette: 'from-red-500 via-orange-500 to-yellow-400',
  },
  {
    id: 10,
    slug: 'dizzytooskinny',
    name: 'DizzyTooSkinny',
    city: 'Cairo',
    vibe: 'Grime & bass alchemist',
    image: dizzytooskinnyImg,
    heroImage: dizzytooskinnyImg,
    palette: 'from-emerald-400 via-green-500 to-lime-400',
  },
  {
    id: 11,
    slug: 'ahmed-santa',
    name: 'Ahmed Santa',
    city: 'Alexandria',
    vibe: 'Soulful storyteller',
    image: ahmedsantaImg,
    heroImage: ahmedsantaImg,
    palette: 'from-pink-300 via-rose-400 to-red-400',
  },
  {
    id: 12,
    slug: 'abo-el-anwar',
    name: 'Abo El Anwar',
    city: 'Cairo',
    vibe: 'Darkwave drill captain',
    image: aboelanwarImg,
    heroImage: aboelanwarImg,
    palette: 'from-slate-500 via-zinc-700 to-black',
  },
  {
    id: 13,
    slug: 'karim-osama',
    name: 'Karim Osama',
    city: 'Cairo',
    vibe: 'Future funk engineer',
    image: karimosamaImg,
    heroImage: karimosamaImg,
    palette: 'from-fuchsia-400 via-pink-500 to-orange-400',
  },
  {
    id: 14,
    slug: 'mond',
    name: 'Mond',
    city: 'Maadi',
    vibe: 'Alt-pop rap hybrid',
    image: mondImg,
    heroImage: mondImg,
    palette: 'from-indigo-300 via-violet-400 to-fuchsia-500',
  },
  {
    id: 15,
    slug: 'shahyn',
    name: 'Shahyn',
    city: 'Cairo',
    vibe: 'Street narrative tactician',
    image: shahynImg,
    heroImage: shahynImg,
    palette: 'from-amber-400 via-emerald-400 to-cyan-400',
  },
  {
    id: 16,
    slug: 'tulte',
    name: 'Tulte',
    city: 'Gouna',
    vibe: 'Chillwave sand poet',
    image: tulteImg,
    heroImage: tulteImg,
    palette: 'from-teal-300 via-cyan-300 to-sky-400',
  },
  {
    id: 17,
    slug: 'karim-enzo',
    name: 'Karim Enzo',
    city: 'Cairo',
    vibe: 'Afro-trap architect',
    image: karimenzoImg,
    heroImage: karimenzoImg,
    palette: 'from-rose-300 via-amber-400 to-yellow-400',
  },
  {
    id: 18,
    slug: 'young-jo',
    name: 'YOUNG JO',
    city: 'Cairo',
    vibe: 'Hyperpop drill hybrid',
    image: abyusifImg,
    heroImage: abyusifImg,
    palette: 'from-purple-400 via-purple-600 to-indigo-600',
  },
  {
    id: 19,
    slug: 'fl-ex',
    name: 'FL EX',
    city: 'Hurghada',
    vibe: 'Desert bass mechanic',
    image: flexImg,
    heroImage: flexImg,
    palette: 'from-cyan-400 via-emerald-400 to-lime-300',
  },
  {
    id: 20,
    slug: 'husayn',
    name: 'Husayn',
    city: 'Cairo',
    vibe: 'Poetic boom trap',
    image: husaynImg,
    heroImage: husaynImg,
    palette: 'from-stone-300 via-zinc-500 to-slate-700',
  },
  {
    id: 21,
    slug: 'el-joker',
    name: 'El Joker',
    city: 'Cairo',
    vibe: 'Mythic punchline king',
    image: eljokerImg,
    heroImage: eljokerImg,
    palette: 'from-amber-500 via-orange-600 to-red-500',
  },
];

const fallbackSlug = (name = '') =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const buildArtist = (artist, index) => {
  const safeImage = artist.image ?? fallbackImages[index % fallbackImages.length];
  const heroImage = artist.heroImage ?? safeImage;
  const stageName = artist.name;
  const slug = artist.slug ?? fallbackSlug(stageName);

  return {
    id: artist.id,
    name: stageName,
    codename: stageName,
    slug,
    city: artist.city ?? 'Cairo',
    vibe: artist.vibe ?? 'Underground rap architect',
    palette: artist.palette ?? 'from-emerald-400 via-lime-400 to-cyan-400',
    image: safeImage,
    heroImage,
    imagePosition: artist.imagePosition ?? 'center',
    heroPosition: artist.heroPosition ?? 'center',
    bio:
      artist.bio ??
      `${stageName} bends Nile humidity into grainy 808s, pairing grainy warehouse drums with poetic dispatches from Cairo's midnight grid.`,
    stats:
      artist.stats ??
      [
        { label: 'City Signal', value: artist.city ?? 'Cairo' },
        { label: 'Energy', value: artist.vibe ?? 'Alt Rap' },
        { label: 'Latest Drop', value: artist.latest ?? 'Cipher Tape Vol. ' + String((index % 4) + 1) },
      ],
    featuredTracks:
      artist.featuredTracks ??
      [
        { title: `${stageName} // Midnight Cipher`, description: 'Bootleg recorded on a Zamalek rooftop with analog delays.' },
        { title: 'Nile Drift', description: `Collab with Cairo beat cartel showcasing ${stageName}'s raw cadence.` },
      ],
    upcomingShows:
      artist.upcomingShows ??
      [
        { venue: `${artist.city ?? 'Cairo'} Warehouse`, date: 'Soon // coordinates encrypted' },
        { venue: 'Secret rooftop session', date: 'TBA' },
      ],
    socials:
      artist.socials ?? {
        instagram: '#',
        youtube: '#',
        spotify: '#',
      },
  };
};

export const artistProfiles = baseArtists.map(buildArtist);

const profileById = new Map(artistProfiles.map((profile) => [profile.id, profile]));
const profileBySlug = new Map(artistProfiles.map((profile) => [profile.slug, profile]));

export const artistSlugs = artistProfiles.map((profile) => profile.slug);

export const getArtistById = (id) => profileById.get(Number(id));
export const getArtistBySlug = (slug) => profileBySlug.get(slug);

export default artistProfiles;

