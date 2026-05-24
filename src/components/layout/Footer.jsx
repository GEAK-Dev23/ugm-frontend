import { Link } from "react-router-dom";
import { SOCIAL_LINKS } from "../../constants";
import styles from "./Footer.module.css";

const LOGO_WHITE = "/images/logo-ugm-blanc.png";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* ── Colonne 1 : Logo + description ── */}
        <div className={styles.brand}>
          {/*
            Logo : width et height non forcés en JSX
            Le CSS gère height:44px + width:auto pour préserver le ratio.
            object-fit:contain comme filet de sécurité.
          */}
          <img
            src={LOGO_WHITE}
            alt="Undiluted Gospel Media"
            className={styles.logoImg}
          />
          <p className={styles.tagline}>
            Partager l&apos;Évangile sans compromis,
            <br />
            au-delà des frontières.
          </p>
          <div className={styles.socials}>
            {SOCIAL_LINKS.map(({ platform, url }) => (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noreferrer"
                className={styles.socialLink}
                aria-label={platform}
              >
                <span className={styles.socialIcon}>
                  {platform[0].toUpperCase()}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* ── Colonne 2 : Contenus ── */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contenus</h4>
          <ul className={styles.colLinks}>
            <li>
              <Link to="/accueil/articles">Articles</Link>
            </li>
            <li>
              <Link to="/accueil/podcasts">Podcasts</Link>
            </li>
            <li>
              <Link to="/accueil/videos">Vidéos</Link>
            </li>
            <li>
              <Link to="/accueil/live">Live</Link>
            </li>
            <li>
              <Link to="/accueil/evenements">Événements</Link>
            </li>
          </ul>
        </div>

        {/* ── Colonne 3 : Communauté ── */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Communauté</h4>
          <ul className={styles.colLinks}>
            <li>
              <Link to="/espace-membre">Espace membre</Link>
            </li>
            <li>
              <Link to="/accueil/inscription">S&apos;inscrire</Link>
            </li>
            <li>
              <Link to="/accueil/boutique">Boutique</Link>
            </li>
            <li>
              <Link to="/accueil/dons">Faire un don</Link>
            </li>
          </ul>
        </div>

        {/* ── Colonne 4 : À propos ── */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>À propos</h4>
          <ul className={styles.colLinks}>
            <li>
              <Link to="/accueil/a-propos">Notre mission</Link>
            </li>
            <li>
              <Link to="/accueil/contact">Contact</Link>
            </li>
            <li>
              <Link to="#">Mentions légales</Link>
            </li>
            <li>
              <Link to="#">Confidentialité</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bas de page ── */}
      <div className={styles.bottom}>
        <div className="container">
          <p>© {year} Undiluted Gospel Media. Tous droits réservés.</p>
          <p className={styles.verse}>
            « Car je n&apos;ai pas honte de l&apos;Évangile » — Rm 1:16
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
