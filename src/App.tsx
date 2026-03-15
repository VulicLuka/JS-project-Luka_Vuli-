import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import ONamaPage from './pages/ONamaPage';
import KontaktPage from './pages/KontaktPage';
import ProgramiVjezbanjaPage from './pages/ProgramiVjezbanjaPage';
import MasazaPage from './pages/MasazaPage';
import LiceITijeloPage from './pages/LiceITijeloPage';
import NordijskoHodanjePage from './pages/NordijskoHodanjePage';
import LimfnaDrenazaPage from './pages/LimfnaDrenazaPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage'; // 👈
import PoklonBonoviPage from './pages/PoklonBonoviPage';
import KorektivneVjezbePage from './pages/KorektivneVjezbePage';
import VjezbeSnagatMobilnostPage from './pages/VjezbeSnagatMobilnostPage';
import VjezbeOblikovanjeIijelaPage from './pages/VjezbeOblikovanjeIijelaPage';
import MasazaLeda from './pages/Masazaleda';
import OpustajucaMasazaPage from './pages/OpustajucaMasazaPage';
import SportskaMasazaPage from './pages/SportskaMasazaPage';
import AnticelulitnaPage from './pages/AnticelulitnaPage';
import MasazaTrudnicePage from './pages/MasazaTrudnicePage';
import MasazaLicaVrataPage from './pages/MasazaLicaVrataPage';
import MasazaRukuSakaPage from './pages/MasazaRukuSakaPage';
import MasazaNaPrijenosnojStoliciPage from './pages/MasazaNaPrijenosnojStoliciPage';
import TretmaniLicaPage from './pages/TretmaniLicaPage';
import TretmaniTijelaPage from './pages/TretmaniTijelaPage';
import PolitikaOKolacicimaPage from './pages/PolitikaOKolacicimaPage';
import PravilaOPrivatnostiPage from './pages/PravilaOPrivatnostiPage';
import ImpressumPage from './pages/ImpressumPage';
import CjenikPage from './pages/CjenikPage';
import WhatsAppButton from "./components/WhatsAppButton";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/o-nama" element={<ONamaPage />} />
        <Route path="/kontakt" element={<KontaktPage />} />
        <Route path="/programi-vjezbanja" element={<ProgramiVjezbanjaPage />} />
        <Route path="/korektivne-vjezbe" element={<KorektivneVjezbePage />} />
        <Route path="/vjezbe-snaga-mobilnost" element={<VjezbeSnagatMobilnostPage />} />
        <Route path="/vjezbe-oblikovanje-tijela" element={<VjezbeOblikovanjeIijelaPage />} />
        <Route path="/masaza" element={<MasazaPage />} />
        <Route path="/masaza/masaza-leda" element={<MasazaLeda />} />
        <Route path="/masaza/opustajuca" element={<OpustajucaMasazaPage />} />
        <Route path="/masaza/sportska" element={<SportskaMasazaPage />} />
        <Route path="/masaza/anticelulitna" element={<AnticelulitnaPage />} />
        <Route path="/masaza/trudnice" element={<MasazaTrudnicePage />} />
        <Route path="/masaza/lica-vrata" element={<MasazaLicaVrataPage />} />
        <Route path="/masaza/ruku-saka" element={<MasazaRukuSakaPage />} />
        <Route path="/masaza/prijenosna-stolica" element={<MasazaNaPrijenosnojStoliciPage />} />
        <Route path="/lice-i-tijelo" element={<LiceITijeloPage />} />
        <Route path="/tretmani-lica" element={<TretmaniLicaPage />} />
        <Route path="/tretmani-tijela" element={<TretmaniTijelaPage />} />
        <Route path="/nordijsko-hodanje" element={<NordijskoHodanjePage />} />
        <Route path="/limfna-drenaza" element={<LimfnaDrenazaPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/poklon-bonovi" element={<PoklonBonoviPage />} />
        <Route path="/cjenik" element={<CjenikPage />} />
        <Route path="/politika-o-kolacicima" element={<PolitikaOKolacicimaPage />} />
        <Route path="/pravila-o-privatnosti" element={<PravilaOPrivatnostiPage />} />
        <Route path="/impressum" element={<ImpressumPage />} />
      </Routes>
      <WhatsAppButton />
    </BrowserRouter>
  );
}

export default App;
