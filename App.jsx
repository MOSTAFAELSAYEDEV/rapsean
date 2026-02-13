import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ArtistPage from './pages/ArtistPage';
import MarwanPabloPage from './pages/artists/MarwanPablo';
import WegzPage from './pages/artists/Wegz';
import AfrotoPage from './pages/artists/Afroto';
import AbyusifPage from './pages/artists/Abyusif';
import ZiadZazaPage from './pages/artists/ZiadZaza';
import LegeCyPage from './pages/artists/LegeCy';
import MousvPage from './pages/artists/Mousv';
import SadatPage from './pages/artists/Sadat';
import ShehabElSayedPage from './pages/artists/ShehabElSayed';
import DizzyTooSkinnyPage from './pages/artists/DizzyTooSkinny';
import AhmedSantaPage from './pages/artists/AhmedSanta';
import AboElAnwarPage from './pages/artists/AboElAnwar';
import KarimOsamaPage from './pages/artists/KarimOsama';
import MondPage from './pages/artists/Mond';
import ShahynPage from './pages/artists/Shahyn';
import TultePage from './pages/artists/Tulte';
import KarimEnzoPage from './pages/artists/KarimEnzo';
import YoungJoPage from './pages/artists/YoungJo';
import FlExPage from './pages/artists/FlEx';
import HusaynPage from './pages/artists/Husayn';
import ElJokerPage from './pages/artists/ElJoker';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/artist/marwan-pablo" element={<MarwanPabloPage />} />
        <Route path="/artist/wegz" element={<WegzPage />} />
        <Route path="/artist/afroto" element={<AfrotoPage />} />
        <Route path="/artist/abyusif" element={<AbyusifPage />} />
        <Route path="/artist/ziad-zaza" element={<ZiadZazaPage />} />
        <Route path="/artist/lege-cy" element={<LegeCyPage />} />
        <Route path="/artist/mousv" element={<MousvPage />} />
        <Route path="/artist/sadat" element={<SadatPage />} />
        <Route path="/artist/shehab-elsayed" element={<ShehabElSayedPage />} />
        <Route path="/artist/dizzytooskinny" element={<DizzyTooSkinnyPage />} />
        <Route path="/artist/ahmed-santa" element={<AhmedSantaPage />} />
        <Route path="/artist/abo-el-anwar" element={<AboElAnwarPage />} />
        <Route path="/artist/karim-osama" element={<KarimOsamaPage />} />
        <Route path="/artist/mond" element={<MondPage />} />
        <Route path="/artist/shahyn" element={<ShahynPage />} />
        <Route path="/artist/tulte" element={<TultePage />} />
        <Route path="/artist/karim-enzo" element={<KarimEnzoPage />} />
        <Route path="/artist/young-jo" element={<YoungJoPage />} />
        <Route path="/artist/fl-ex" element={<FlExPage />} />
        <Route path="/artist/husayn" element={<HusaynPage />} />
        <Route path="/artist/el-joker" element={<ElJokerPage />} />
        <Route path="/artist/:id" element={<ArtistPage />} />
      </Routes>
    </BrowserRouter>
  );
}


