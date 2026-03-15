import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-sky-700">
      {/* Strong wave background (bigger spread, lower opacity) */}
      <div className="pointer-events-none absolute inset-0">
        {/* top glow (bigger + lighter) */}
        <div className="absolute -top-48 left-1/2 h-[700px] w-[1400px] -translate-x-1/2 rounded-full bg-sky-400/14 blur-3xl" />
        {/* right crest (bigger + lighter) */}
        <div className="absolute top-0 -right-80 h-[820px] w-[820px] rounded-full bg-cyan-400/14 blur-3xl" />
        {/* left deep wave (bigger + lighter) */}
        <div className="absolute -bottom-80 -left-72 h-[900px] w-[1500px] rounded-full bg-blue-500/10 blur-3xl" />
        {/* subtle teal undertone (very low) */}
        <div className="absolute -bottom-96 right-0 h-[700px] w-[1200px] rounded-full bg-teal-400/07 blur-3xl" />

        {/* sheen / flow (reduced opacity) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_68%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,rgba(34,211,238,0.14),transparent_66%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.12),transparent_70%)]" />

        {/* wave bands (lower opacity so it doesn’t “stripe”) */}
        <div className="absolute inset-0 opacity-18 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.08)_24%,transparent_48%,rgba(255,255,255,0.06)_70%,transparent_88%)]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* IMPORTANT: removed "Ostalo" column, so grid is now 4 columns on lg */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Usluge</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/programi-vjezbanja" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Programi vježbanja
                </Link>
              </li>
              <li>
                <Link to="/lice-i-tijelo" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Lice i tijelo
                </Link>
              </li>
              <li>
                <Link to="/masaza" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Masaže
                </Link>
              </li>
              <li>
                <Link to="/nordijsko-hodanje" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Nordijsko hodanje
                </Link>
              </li>
              <li>
                <Link to="/limfna-drenaza" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Limfna drenaža
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Informacije</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/o-nama" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  O nama
                </Link>
              </li>
              <li>
                <Link to="/kontakt" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Kontakt
                </Link>
              </li>
              <li>
                <Link to="/poklon-bonovi" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Poklon bon
                </Link>
              </li>
              <li>
                <Link to="/cjenik" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Cjenik
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Kontaktiraj nas</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="text-cyan-200 flex-shrink-0 mt-1" size={18} />
                <p className="text-sky-100/90 text-sm">
                  Radnička cesta 20 A/ 6. kat<br />
                  Zagreb
                </p>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="text-cyan-200 flex-shrink-0 mt-1" size={18} />
                <a href="mailto:info@estefit.eu" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  info@estefit.eu
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="text-cyan-200 flex-shrink-0 mt-1" size={18} />
                <a href="tel:+385923817208" className="text-sky-100/90 hover:text-white transition-colors text-sm">
                  092 3817 208
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-4 text-white">Radno vrijeme</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-sky-100/90">
                <span className="font-medium text-white">Ponedjeljak, srijeda i petak:</span><br />
                <span className="text-cyan-200">13:00-20:00 h</span>
              </li>
              <li className="text-sky-100/90">
                <span className="font-medium text-white">Utorak i četvrtak:</span><br />
                <span className="text-cyan-200">07:00-14:00 h</span>
              </li>
              <li className="text-sky-100/90">
                <span className="font-medium text-white">Subota:</span><br />
                <span className="text-cyan-200">07:00-13:00 h</span>
              </li>
              <li className="text-cyan-200 font-medium">Radimo i po dogovoru!</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 pt-8">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* left bottom - discreet legal (VERTICAL links) */}
              <div className="w-full md:w-auto text-left">
                <p className="text-sky-100/55 text-xs leading-relaxed">
                  © {year} EsteFit
                </p>

                <div className="mt-2 flex flex-col gap-1 text-[11px] text-sky-100/55">
                  <Link to="/politika-o-kolacicima" className="hover:text-white transition-colors w-fit">
                    Politika o kolačićima
                  </Link>
                  <Link to="/pravila-o-privatnosti" className="hover:text-white transition-colors w-fit">
                    Pravila o privatnosti
                  </Link>
                  <Link to="/impressum" className="hover:text-white transition-colors w-fit">
                    Impressum
                  </Link>
                </div>
              </div>

              {/* right - socials */}
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=100082887474885"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white p-3 rounded-xl hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg shadow-blue-950/25"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.instagram.com/estefit.zagreb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-br from-cyan-400 to-blue-500 text-white p-3 rounded-xl hover:from-cyan-300 hover:to-blue-400 transition-all shadow-lg shadow-blue-950/25"
                >
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            <p className="text-sky-100/65 text-xs text-center">
              Potraži nas na mrežama: Facebook i Instagram
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}