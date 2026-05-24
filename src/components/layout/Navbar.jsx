import { useState, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";
import styles from "./Navbar.module.css";

// Les paths sont maintenant sous /accueil/...
const NAV = [
  { label: "Accueil", path: "/accueil", home: true },
  { label: "Articles", path: "/accueil/articles" },
  { label: "Podcasts", path: "/accueil/podcasts" },
  { label: "Vidéos", path: "/accueil/videos" },
  { label: "Live", path: "/accueil/live", live: true },
  { label: "Événements", path: "/accueil/evenements" },
  { label: "Boutique", path: "/accueil/boutique" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("FR");
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      setScrolled(window.scrollY > 50);
      setPct((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", open);
    return () => document.body.classList.remove("no-scroll");
  }, [open]);

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.solid : ""}`}>
        <div className={styles.inner}>
          {/* ── Logo → Accueil ── */}
          <Link
            to="/accueil"
            className={styles.logo}
            onClick={() => setOpen(false)}
          >
            <img
              src={
                scrolled ? "/images/logo-ugm.png" : "/images/logo-ugm-blanc.png"
              }
              alt="Undiluted Gospel Media"
              height="40"
            />
          </Link>

          {/* ── Liens desktop ── */}
          <nav className={styles.links}>
            {NAV.map(({ label, path, live, home }) => (
              <NavLink
                key={path}
                to={path}
                end={!!home}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ""} ${home ? styles.homeLink : ""}`
                }
              >
                {home && (
                  <svg
                    className={styles.homeIcon}
                    width="13"
                    height="13"
                    viewBox="0 0 13 13"
                    fill="none"
                  >
                    <path
                      d="M1 5.5L6.5 1 12 5.5V12H8.5V8.5h-3V12H1V5.5Z"
                      stroke="currentColor"
                      strokeWidth="1.3"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                {live && <span className={styles.dot} />}
                {label}
              </NavLink>
            ))}
          </nav>

          {/* ── Droite ── */}
          <div className={styles.right}>
            {/* Lang toggle */}
            <button
              className={styles.lang}
              onClick={() => setLang((l) => (l === "FR" ? "EN" : "FR"))}
            >
              <span className={styles.langOn}>{lang}</span>
              <span className={styles.sep}>·</span>
              <span className={styles.langOff}>
                {lang === "FR" ? "EN" : "FR"}
              </span>
            </button>

            {/* Connexion */}
            <Link to="/accueil/connexion" className={styles.loginBtn}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle
                  cx="7"
                  cy="4"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                />
                <path
                  d="M1.5 12.5c0-3.038 2.462-5.5 5.5-5.5s5.5 2.462 5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              <span>Connexion</span>
            </Link>

            {/* CTA */}
            <Link to="/accueil/dons" className={styles.cta}>
              Soutenir
              <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                <path
                  d="M1 5.5h9M5.5 1l4.5 4.5-4.5 4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            {/* Burger */}
            <button
              className={`${styles.burger} ${open ? styles.burgerX : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-label="Menu"
            >
              <span />
              <span />
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className={styles.prog}>
          <div
            className={styles.progFill}
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </div>
      </header>

      {/* ── Menu plein écran ── */}
      <aside className={`${styles.overlay} ${open ? styles.overlayOpen : ""}`}>
        <div className={styles.overlayGrid}>
          <div className={styles.overlayLeft}>
            {[
              ...NAV,
              { label: "À propos", path: "/accueil/a-propos" },
              { label: "Contact", path: "/accueil/contact" },
            ].map(({ label, path }, i) => (
              <NavLink
                key={path}
                to={path}
                className={styles.bigLink}
                style={{ transitionDelay: open ? `${i * 50}ms` : "0ms" }}
                onClick={() => setOpen(false)}
              >
                <sup className={styles.bigNum}>
                  {String(i + 1).padStart(2, "0")}
                </sup>
                {label}
              </NavLink>
            ))}
          </div>

          <div className={styles.overlayRight}>
            <blockquote className={styles.quote}>
              <p>« Car je n&apos;ai pas honte de l&apos;Évangile de Christ »</p>
              <cite>— Romains 1:16</cite>
            </blockquote>
            <div className={styles.socials}>
              {["YouTube", "Facebook", "Instagram", "Twitter"].map((s) => (
                <a key={s} href="#" className={styles.social}>
                  {s}
                </a>
              ))}
            </div>
            <img
              src="/images/logo-ugm-blanc.png"
              alt="UGM"
              height="28"
              className={styles.overlayLogo}
            />
          </div>
        </div>
      </aside>
    </>
  );
}
