import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  Award,
  Clock,
  MapPin,
  Phone,
  Search,
  Snowflake,
  TreePine,
  X,
} from 'lucide-react';
import './style.css';
import './peking-inline.css';
import heroKerstImg from './assets/images/hero_peking_kerst_1796906018452.jpg';
import { MENU_CATEGORIES, OPENING_HOURS } from './data/menuData';
import { SnowfallCanvas } from './components/SnowfallCanvas';
import {
  HeaderFairyLights,
  HollyDivider,
  StarOrnament,
} from './components/FestiveOrnaments';

interface OpeningStatus {
  isOpen: boolean;
  label: string;
  todayName: string;
  isChristmasDay: boolean;
  currentYear: number;
}

const WEEKDAYS_NL = [
  'Zondag',
  'Maandag',
  'Dinsdag',
  'Woensdag',
  'Donderdag',
  'Vrijdag',
  'Zaterdag',
];

function getAmsterdamOpeningStatus(): OpeningStatus {
  const now = new Date();
  const nlString = now.toLocaleString('en-US', {
    timeZone: 'Europe/Amsterdam',
  });
  const nlDate = new Date(nlString);
  const day = nlDate.getDay();
  const month = nlDate.getMonth() + 1;
  const dateNum = nlDate.getDate();
  const hour = nlDate.getHours();
  const min = nlDate.getMinutes();
  const time = hour + min / 60;
  const currentYear = nlDate.getFullYear();

  const isChristmasDay = month === 12 && (dateNum === 25 || dateNum === 26);
  const isNewYearsDay = month === 1 && dateNum === 1;
  const isHoliday = isChristmasDay || isNewYearsDay;
  const isTuesdayClosed = day === 2 && !isHoliday;

  const holidayPrefix = isChristmasDay
    ? dateNum === 25
      ? 'Eerste Kerstdag · '
      : 'Tweede Kerstdag · '
    : '';

  if (isTuesdayClosed) {
    return {
      isOpen: false,
      label: 'Momenteel gesloten — dinsdag zijn wij gesloten',
      todayName: WEEKDAYS_NL[day],
      isChristmasDay,
      currentYear,
    };
  }

  if (time >= 16 && time < 20.75) {
    return {
      isOpen: true,
      label: `${holidayPrefix}Nu geopend — keuken tot 20:45`,
      todayName: WEEKDAYS_NL[day],
      isChristmasDay,
      currentYear,
    };
  }

  if (time >= 20.75 && time < 21) {
    return {
      isOpen: true,
      label: `${holidayPrefix}Bijna sluitingstijd — nog even snel bestellen!`,
      todayName: WEEKDAYS_NL[day],
      isChristmasDay,
      currentYear,
    };
  }

  return {
    isOpen: false,
    label: `${holidayPrefix}Momenteel gesloten — open van 16:00 tot 21:00`,
    todayName: WEEKDAYS_NL[day],
    isChristmasDay,
    currentYear,
  };
}

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [logoImgFailed, setLogoImgFailed] = useState(false);
  const [footerLogoFailed, setFooterLogoFailed] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const [openingStatus, setOpeningStatus] = useState<OpeningStatus>(() =>
    getAmsterdamOpeningStatus()
  );

  // Realtime openingstijden updater (elke 30 seconden)
  useEffect(() => {
    const update = () => setOpeningStatus(getAmsterdamOpeningStatus());
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Header scroll effect
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Body scroll lock bij mobiel menu
  useEffect(() => {
    document.body.style.overflow = navOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [navOpen]);

  // Reveal on scroll observer
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    const elements = document.querySelectorAll('.section, .stat-card, .contact-block');
    elements.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = (
    e: MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      setNavOpen(false);
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  // Gefilterde menukaart
  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_CATEGORIES.filter(
      (cat) => selectedCategory === 'all' || cat.id === selectedCategory
    )
      .map((cat) => {
        if (!query) return cat;
        const matchingItems = cat.items.filter(
          (item) =>
            item.name.toLowerCase().includes(query) ||
            item.num.toLowerCase().includes(query) ||
            cat.title.toLowerCase().includes(query)
        );
        return { ...cat, items: matchingItems };
      })
      .filter((cat) => cat.items.length > 0);
  }, [searchQuery, selectedCategory]);

  const totalVisibleDishes = useMemo(
    () => filteredCategories.reduce((sum, cat) => sum + cat.items.length, 0),
    [filteredCategories]
  );

  const hasActiveFilter = searchQuery.trim() !== '' || selectedCategory !== 'all';

  return (
    <>
      <SnowfallCanvas enabled={snowEnabled} />

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`} id="header">
        <div className="container header-inner">
          <a
            href="#home"
            onClick={(e) => handleAnchorClick(e, '#home')}
            className="logo logo-image"
          >
            {!logoImgFailed ? (
              <img
                src="https://www.pekingblaricum.nl/logo.svg"
                alt="Peking - sinds 1983"
                className="logo-img"
                referrerPolicy="no-referrer"
                onError={() => setLogoImgFailed(true)}
              />
            ) : (
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontWeight: 700,
                  fontSize: '20px',
                  color: 'var(--color-red)',
                  whiteSpace: 'nowrap',
                }}
              >
                Peking Blaricum
              </span>
            )}
          </a>

          <button
            type="button"
            className={`nav-toggle ${navOpen ? 'open' : ''}`}
            id="navToggle"
            aria-label={navOpen ? 'Menu sluiten' : 'Menu openen'}
            aria-expanded={navOpen}
            onClick={() => setNavOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav ${navOpen ? 'open' : ''}`} id="nav">
            <ul className="nav-list">
              <li>
                <a
                  href="#home"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#home')}
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#over-ons"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#over-ons')}
                >
                  Over ons
                </a>
              </li>
              <li>
                <a
                  href="#afhaalmenus"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#afhaalmenus')}
                >
                  Afhaalmenu&apos;s
                </a>
              </li>
              <li>
                <a
                  href="#menukaart"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#menukaart')}
                >
                  Menukaart
                </a>
              </li>
              <li>
                <a
                  href="#openingstijden"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#openingstijden')}
                >
                  Openingstijden
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="nav-link"
                  onClick={(e) => handleAnchorClick(e, '#contact')}
                >
                  Contact
                </a>
              </li>
              <li>
                <a href="tel:0355261358" className="btn btn-primary nav-cta">
                  035 526 1358
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <HeaderFairyLights />
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-bg" />
        {!heroImgFailed && (
          <img
            src={heroKerstImg}
            alt="Feestelijke kersttafel met rode lampionnen en dennengroen bij Peking Blaricum"
            className="hero-photo"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
          />
        )}
        <div className="hero-scrim" />
        <div className="hero-pattern" />

        <div className="container hero-inner">
          <div className="hero-content">
            <p className="hero-eyebrow">Welkom bij Peking Blaricum</p>
            <h1 className="hero-title">
              <span className="hero-title-nl">Peking</span>
              <span className="hero-title-sub">
                Chinees Indisch Afhaalrestaurant · sinds 1983
              </span>
            </h1>

            <div className="hero-festive-greeting">
              <StarOrnament size={16} />
              <span>Fijne Feestdagen · Ook tijdens de kerstdagen geopend voor afhaal</span>
              <StarOrnament size={16} />
            </div>

            <div className="hero-subtitle-container">
              <p className="hero-lead">
                Al ruim 40 jaar de smaak van China en Indonesië in Blaricum.
              </p>
              <p className="hero-lead">
                Verse feestgerechten, eerlijke prijzen, snel klaar voor thuis onder de kerstboom.
              </p>
            </div>

            <div className="hero-actions">
              <a
                href="#afhaalmenus"
                className="btn btn-primary btn-lg"
                onClick={(e) => handleAnchorClick(e, '#afhaalmenus')}
              >
                Bekijk kerst- &amp; menukaart
              </a>
              <a href="tel:0355261358" className="btn btn-ghost btn-lg">
                <Phone size={18} aria-hidden="true" />
                Bel &amp; bestel: 035 526 1358
              </a>
            </div>

            <div className="hero-meta">
              <div className="hero-meta-item">
                <Clock size={17} className="hero-meta-icon" aria-hidden="true" />
                <span>Dagelijks 16:00 - 21:00 (behalve Dinsdag, m.u.v. feestdagen)</span>
              </div>
              <div className="hero-meta-item">
                <MapPin size={17} className="hero-meta-icon" aria-hidden="true" />
                <span>Wetering 35-39, Blaricum</span>
              </div>
              <div className="hero-meta-item">
                <Award size={17} className="hero-meta-icon" aria-hidden="true" />
                <span>Sinds 1983 — al meer dan 40 jaar</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Over ons */}
      <section className="section" id="over-ons">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="section-eyebrow">Welkom bij Peking</span>
            <h2 className="section-title">Authentieke smaken, warme feestdagen</h2>
            <HollyDivider />
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p>
                Sinds 1983 is <strong>Chinees Indisch Restaurant Peking</strong> een
                vertrouwd adres in Blaricum. Wat begon als een bescheiden afhaalzaak, is
                uitgegroeid tot een begrip in de regio. Onze gerechten worden dagelijks
                vers bereid door onze ervaren kok, met dezelfde recepten als waar onze
                gasten al generaties lang — en zeker tijdens de feestdagen — van
                genieten.
              </p>
              <p>
                Van klassiekers als <em>Babi Pangang</em> en <em>Nasi Rames</em> tot
                verfijnde <em>Szechuan</em>-gerechten en feestelijke{' '}
                <em>rijsttafels</em> voor het hele gezin — bij Peking vindt u de rijke
                traditie van de Chinese en Indonesische keuken terug in iedere hap.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-num">40+</div>
                <div className="stat-label">Jaar ervaring</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">120+</div>
                <div className="stat-label">Gerechten</div>
              </div>
              <div className="stat-card">
                <div className="stat-num">6</div>
                <div className="stat-label">Dagen per week</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Afhaalmenu's */}
      <section className="section section-alt" id="afhaalmenus">
        <div className="container">
          <div className="afhaalmenus-hero">
            <span className="section-eyebrow">Samen genieten met Kerst</span>
            <h2>Afhaalmenu&apos;s</h2>
            <p className="afhaalmenus-sub">
              Ideaal om thuis samen feestelijk van te genieten voor twee personen
            </p>
          </div>

          <div className="afhaalmenu-centered">
            <h3>Peking Afhaalmenu-A</h3>
            <p className="sub">voor 2 personen met 2 witte rijst</p>
            <ul>
              <li>4 stuks kleine loempia&apos;s</li>
              <li>Saté 2 stokjes</li>
              <li>Kroepoek</li>
              <li>
                <strong>Tja Sieuw</strong>
                <br />
                <small>
                  (spec. op Chinese wijze geroosterd varkensvlees met pikante saus)
                </small>
              </li>
              <li>
                <strong>Kipfilet in Ketjapsaus</strong>
                <br />
                <small>(kipfilet met zoete pikante saus)</small>
              </li>
            </ul>
            <p className="note">andere gerechten niet mogelijk.</p>
            <div className="price">&euro; 23,50</div>
          </div>

          <HollyDivider />

          <div className="afhaalmenu-centered">
            <h3>Peking Afhaalmenu-B</h3>
            <p className="sub">voor 2 personen met 2 witte rijst</p>
            <ul>
              <li>4 stuks kleine loempia&apos;s</li>
              <li>Saté 2 stokjes</li>
              <li>Kroepoek</li>
              <li>
                <strong>Babi Pangang</strong>
                <br />
                <small>(geroosterd varkensvlees in pikante saus)</small>
              </li>
              <li>
                <strong>Foe Yong Hai met kipfilet</strong>
                <br />
                <small>(omelet met kipfilet)</small>
              </li>
            </ul>
            <p className="note">andere gerechten niet mogelijk.</p>
            <div className="price">&euro; 23,50</div>
          </div>

          <div className="afhaalmenu-toeslag-center">
            <p>
              i.p.v. witte rijst ook te leveren met:
              <br />
              Nasi of Bami per portie <strong>&euro; 2,00</strong>
              <br />
              Mihoen of Chinese Bami per portie <strong>&euro; 4,00</strong>
            </p>
            <div className="afhaalmenu-download-wrap">
              <a
                href="https://www.pekingblaricum.nl/menukaart-afbeelding.png"
                download
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Download volledige menukaart
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Menukaart */}
      <section className="section" id="menukaart">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="section-eyebrow">Feestelijke keuzes</span>
            <h2
              className="section-title"
              style={{ color: 'var(--color-red-dark)' }}
            >
              Volledige Menukaart
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: '14px' }}>
              Meeneem-prijslijst november 2025 Chinees · Indisch · Restaurant
            </p>
          </div>

          {/* Interactieve menuzoeker & categoriefilter */}
          <div className="menu-toolbar">
            <div className="menu-search-wrap">
              <Search size={16} className="menu-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Zoek op gerecht of nummer (bijv. Babi Pangang, Rijsttafel, 55)..."
                aria-label="Zoek in de menukaart"
                className="menu-search-input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="menu-search-clear"
                  aria-label="Zoekopdracht wissen"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="menu-filter-controls">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter op categorie"
                className="menu-cat-select"
              >
                <option value="all">Alle categorieën ({MENU_CATEGORIES.length})</option>
                {MENU_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.title}
                  </option>
                ))}
              </select>

              <span className="menu-count">
                {totalVisibleDishes}{' '}
                {totalVisibleDishes === 1 ? 'gerecht' : 'gerechten'}
              </span>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="nav-link"
                  style={{ padding: '8px 12px', fontSize: '13px' }}
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="menu-empty">
              <p>
                Geen gerechten gevonden voor &ldquo;{searchQuery}&rdquo;. Probeer een
                andere zoekterm of bekijk alle gerechten.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Toon volledige menukaart
              </button>
            </div>
          ) : (
            <div className="menu-columns">
              {filteredCategories.map((category) => (
                <div className="menu-cat-block" key={category.id}>
                  <div className="menu-cat-block-title">{category.title}</div>
                  <table>
                    <tbody>
                      {category.items.map((item) => (
                        <tr key={`${category.id}-${item.num}`}>
                          <td className="num">{item.num}</td>
                          {item.colSpan2 ? (
                            <td className="name" colSpan={2}>
                              <strong>
                                {item.name} {item.price}
                              </strong>
                            </td>
                          ) : (
                            <>
                              <td className="name">{item.name}</td>
                              <td className="price">{item.price}</td>
                            </>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          <div className="menu-note-box">
            <p>
              In plaats van witte rijst ook te leveren met nasi of bami:{' '}
              <strong>&euro; 2,00</strong> per portie extra
              <br />
              Mihoen, Chinese bami: <strong>&euro; 4,00</strong> per portie extra ·
              Saus apart: <strong>&euro; 0,50</strong> extra
            </p>
          </div>
          <div className="menu-allergie">Heeft u een allergie? Meld het ons!</div>
        </div>
      </section>

      {/* Openingstijden */}
      <section className="section section-alt" id="openingstijden">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="section-eyebrow">Openingstijden &amp; Kerstdagen</span>
            <h2 className="section-title">Openingstijden</h2>
            <HollyDivider />
          </div>
          <div className="hours-card">
            <div className="hours-list">
              {OPENING_HOURS.map((row) => {
                const isToday = row.day === openingStatus.todayName;
                return (
                  <div
                    key={row.day}
                    className={`hours-row ${row.closed ? 'closed' : ''} ${
                      isToday ? 'today' : ''
                    }`}
                  >
                    <div className="hours-day-wrap">
                      <span className="hours-day">{row.day}</span>
                      {isToday && (
                        <span className="hours-today-tag">· Vandaag</span>
                      )}
                    </div>
                    <span className="hours-time">{row.hours}</span>
                  </div>
                );
              })}
            </div>
            <div className="hours-note">
              <p className="hours-holiday-note">
                <TreePine
                  size={15}
                  style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                  aria-hidden="true"
                />
                Ook op Eerste &amp; Tweede Kerstdag (25 &amp; 26 december) geopend van
                16:00 - 21:00 uur!
              </p>
              <p>
                Dagelijks geopend (ook op zon- en feestdagen). Dinsdag gesloten (behalve
                feestdagen). Keuken geopend van 16:00 - 20:45 uur.
              </p>
              <div
                className={`hours-status ${openingStatus.isOpen ? 'open' : 'closed'}`}
                id="hoursStatus"
                role="status"
                aria-live="polite"
              >
                <Clock size={15} aria-hidden="true" />
                <span>{openingStatus.label}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="section" id="contact">
        <div className="container">
          <div className="section-head section-head-center">
            <span className="section-eyebrow">Contactgegevens</span>
            <h2 className="section-title">Contact</h2>
            <HollyDivider />
          </div>
          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-block">
                <div className="contact-icon">
                  <MapPin size={22} aria-hidden="true" />
                </div>
                <h3>Adres</h3>
                <p>
                  Wetering 35-39
                  <br />
                  1261 ND Blaricum
                  <br />
                  Nederland
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Wetering+35-39+Blaricum"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Route plannen &rarr;
                </a>
              </div>
              <div className="contact-block">
                <div className="contact-icon">
                  <Phone size={22} aria-hidden="true" />
                </div>
                <h3>Telefoon</h3>
                <p>
                  <a href="tel:0355261358" className="link-strong">
                    035 526 1358
                  </a>
                </p>
                <p className="muted">
                  Telefonisch bestellen kan tijdens openingstijden — tijdens de
                  kerstdagen raden wij aan tijdig te bellen
                </p>
              </div>
              <div className="contact-block">
                <div className="contact-icon">
                  <Clock size={22} aria-hidden="true" />
                </div>
                <h3>Openingstijden</h3>
                <p>
                  Ma t/m zo: 16:00 - 21:00
                  <br />
                  <em>Dinsdag gesloten (m.u.v. feestdagen)</em>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            {!footerLogoFailed ? (
              <img
                src="https://www.pekingblaricum.nl/logo.svg"
                alt="Peking"
                className="logo-img logo-img-footer"
                referrerPolicy="no-referrer"
                onError={() => setFooterLogoFailed(true)}
              />
            ) : null}
            <div>
              <strong>Peking Blaricum</strong>
              <p>Chinees Indisch Afhaalrestaurant sinds 1983</p>
            </div>
          </div>
          <div className="footer-info">
            <p>Wetering 35-39 · 1261 ND Blaricum</p>
            <p>
              Tel: <a href="tel:0355261358">035 526 1358</a>
            </p>
            <p>
              Dagelijks geopend 16:00 - 21:00 (dinsdag gesloten behalve feestdagen)
            </p>
          </div>
          <div className="footer-copy">
            <p>
              &copy; <span id="year">{openingStatus.currentYear}</span> Peking Blaricum
              — Alle rechten voorbehouden
            </p>
            <p className="footer-wish">Wij wensen u hele fijne kerstdagen en een smakelijk nieuwjaar</p>
          </div>
        </div>
      </footer>

      {/* Sneeuwval aan/uit knop */}
      <button
        type="button"
        className="snow-toggle"
        onClick={() => setSnowEnabled((prev) => !prev)}
        aria-pressed={snowEnabled}
        aria-label={snowEnabled ? 'Sneeuwval uitschakelen' : 'Sneeuwval inschakelen'}
      >
        <Snowflake size={16} aria-hidden="true" />
        <span className="snow-toggle-text">
          {snowEnabled ? 'Sneeuw uit' : 'Sneeuw aan'}
        </span>
      </button>

      {/* Bel & bestel knop */}
      <a
        href="tel:0355261358"
        className="floating-call"
        aria-label="Bel Peking Blaricum"
      >
        <Phone size={18} aria-hidden="true" />
        <span className="floating-call-text">Bel &amp; bestel</span>
      </a>
    </>
  );
}
