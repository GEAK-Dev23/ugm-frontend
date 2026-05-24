import { useState, useEffect, useRef, useCallback } from "react";
import { Link } from "react-router-dom";
/*import Intro from "../../components/layout/Intro";*/
import styles from "./Home.module.css";

/* ─── Hook : intersection observer pour reveal au scroll ─── */
function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Données mock (à remplacer par API) ─── */
const ARTICLES = [
  {
    id: 1,
    slug: "evangile-sans-compromis",
    category: "Prédication",
    title: "L'Évangile sans compromis",
    excerpt:
      "Pourquoi la pureté du message évangélique est plus urgente que jamais dans notre génération.",
    date: "18 mai 2026",
    readTime: "6 min",
    /* ⬇ PHOTO : image éditoriale article — 600×400px, format paysage.
       Suggestion : photo d'une Bible ouverte, chaire d'église, prédicateur en action */
    photo: "/images/articles/article-1.jpg",
  },
  {
    id: 2,
    slug: "puissance-de-la-priere",
    category: "Prière",
    title: "La puissance transformatrice de la prière",
    excerpt:
      "Comment développer une vie de prière profonde qui change tout — vous, et le monde autour de vous.",
    date: "12 mai 2026",
    readTime: "5 min",
    /* ⬇ PHOTO : mains jointes en prière, lumière naturelle douce */
    photo: "/images/articles/article-2.jpg",
  },
  {
    id: 3,
    slug: "temoignage-de-grace",
    category: "Témoignage",
    title: "Un témoignage de grâce extraordinaire",
    excerpt:
      "Un parcours de transformation radicale par la grâce de Dieu, raconté avec une authenticité bouleversante.",
    date: "5 mai 2026",
    readTime: "8 min",
    /* ⬇ PHOTO : portrait de personne heureuse, lumière chaude */
    photo: "/images/articles/article-3.jpg",
  },
];

const PODCASTS = [
  {
    id: 1,
    slug: "ep-42",
    num: "042",
    title: "Foi & Persévérance",
    duration: "45 min",
    date: "20 mai 2026",
  },
  {
    id: 2,
    slug: "ep-41",
    num: "041",
    title: "La grâce qui suffit",
    duration: "38 min",
    date: "13 mai 2026",
  },
  {
    id: 3,
    slug: "ep-40",
    num: "040",
    title: "Évangéliser en 2026",
    duration: "52 min",
    date: "6 mai 2026",
  },
];

const EVENTS = [
  {
    id: 1,
    slug: "conference-2026",
    title: "Conférence Évangélique 2026",
    date: "15–17 Juillet 2026",
    lieu: "Yaoundé, Cameroun",
    type: "Conférence",
    /* ⬇ PHOTO : salle de conférence remplie ou scène d'événement chrétien — 800×500px */
    photo: "/images/events/conf-2026.jpg",
  },
  {
    id: 2,
    slug: "retraite-2026",
    title: "Retraite Spirituelle d'Été",
    date: "2–4 Août 2026",
    lieu: "En ligne — Zoom",
    type: "Retraite",
    /* ⬇ PHOTO : paysage naturel paisible, lac ou forêt au lever du soleil */
    photo: "/images/events/retraite-2026.jpg",
  },
];

const STATS = [
  { n: "500+", label: "Articles" },
  { n: "200+", label: "Épisodes" },
  { n: "50k", label: "Auditeurs" },
  { n: "30+", label: "Pays" },
];

/* ════════════════════════════════════════
   COMPOSANT HOME
════════════════════════════════════════ */
export default function Home() {
  const [showIntro, setShowIntro] = useState(() => {
    // Ne joue l'intro qu'une fois par session
    const seen = sessionStorage.getItem("ugm_intro_seen");
    return !seen;
  });

  const handleIntroDone = useCallback(() => {
    sessionStorage.setItem("ugm_intro_seen", "1");
    setShowIntro(false);
  }, []);

  const [heroRef, heroVisible] = useReveal();
  const [statsRef, statsVisible] = useReveal();
  const [artRef, artVisible] = useReveal();
  const [podRef, podVisible] = useReveal();
  const [evtRef, evtVisible] = useReveal();
  const [donRef, donVisible] = useReveal();

  return (
    <>
      {showIntro && <Intro onDone={handleIntroDone} />}

      <div className={`${styles.page} ${showIntro ? styles.hidden : ""}`}>
        {/* ══════════════════════════════════════
            HERO — Plein écran
        ══════════════════════════════════════ */}
        <section className={styles.hero}>
          {/*
            ⬇ PHOTO HERO (obligatoire — arrière-plan principal)
            ─────────────────────────────────────────────────────
            Dimensions : 1920 × 1080px minimum
            Format     : JPG optimisé (< 400 Ko)
            Contenu    : Foule en adoration / prédicateur sur scène /
                         lever de soleil sur une ville africaine /
                         mains levées dans un culte.
            Emplacement fichier : /public/images/hero-bg.jpg
            Important  : image à fort contraste, côté gauche sombre
                         pour laisser lisible le texte blanc.
          */}
          <div
            className={styles.heroBg}
            style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
          />
          <div className={styles.heroOverlay} />

          {/* Grain animé */}
          <div className={styles.heroGrain} />

          {/* Contenu texte */}
          <div className={`container ${styles.heroContent}`}>
            {/* Chip animé */}
            <div
              className={`${styles.heroChip} ${styles.fadeUp}`}
              style={{ animationDelay: "0.1s" }}
            >
              <span className={styles.chipDot} />
              L'Évangile · Sans dilution
            </div>

            {/* Titre monument */}
            <h1
              className={`${styles.heroTitle} ${styles.fadeUp}`}
              style={{ animationDelay: "0.25s" }}
            >
              Undiluted
              <br />
              <em className={styles.heroItalic}>Gospel</em>
              <span className={styles.heroMedia}> Media</span>
            </h1>

            {/* Sous-titre */}
            <p
              className={`${styles.heroSub} ${styles.fadeUp}`}
              style={{ animationDelay: "0.4s" }}
            >
              Prédication, podcasts, vidéos et événements pour nourrir
              <br className={styles.br} />
              votre foi et partager l'Évangile authentique au monde entier.
            </p>

            {/* CTAs */}
            <div
              className={`${styles.heroCtas} ${styles.fadeUp}`}
              style={{ animationDelay: "0.55s" }}
            >
              <Link to="/articles" className={styles.ctaPrimary}>
                Découvrir nos contenus
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path
                    d="M1 7h12M7 1l6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
              <Link to="/dons" className={styles.ctaGhost}>
                Soutenir le ministère
              </Link>
            </div>

            {/* Scroll indicator */}
            <div
              className={`${styles.scrollHint} ${styles.fadeUp}`}
              style={{ animationDelay: "0.9s" }}
            >
              <div className={styles.scrollLine} />
              <span>Défiler</span>
            </div>
          </div>

          {/* Stats flottants en bas du hero */}
          <div className={styles.heroStats} ref={statsRef}>
            {STATS.map(({ n, label }, i) => (
              <div
                key={label}
                className={`${styles.statItem} ${statsVisible ? styles.statIn : ""}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <strong className={styles.statN}>{n}</strong>
                <span className={styles.statL}>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION FEATURED — Article mis en avant
        ══════════════════════════════════════ */}
        <section className={styles.featured} ref={heroRef}>
          <div
            className={`container ${styles.featuredInner} ${heroVisible ? styles.revealIn : ""}`}
          >
            {/* Image */}
            <div className={styles.featuredImg}>
              {/*
                ⬇ PHOTO FEATURED (article principal en une)
                ─────────────────────────────────────────────
                Dimensions : 900 × 620px
                Format     : JPG
                Contenu    : scène de culte / prédicateur / Bible avec lumière
                Emplacement : /public/images/featured-main.jpg
              */}
              <img src="/images/featured-main.jpg" alt="Article à la une" />
              <span className={styles.featuredBadge}>À la une</span>
            </div>

            {/* Texte */}
            <div className={styles.featuredText}>
              <div className={styles.chip + " " + styles.chipFlame}>
                Prédication
              </div>
              <h2 className={styles.featuredTitle}>
                Prêcher l'Évangile
                <br />
                <em>sans compromis</em>
                <br />
                en 2026
              </h2>
              <p className={styles.featuredExcerpt}>
                Dans un monde qui dilue, relativise et accommode, comment rester
                fidèle à la parole brute et transformatrice de l'Évangile ? Une
                réflexion profonde sur la nature du message chrétien
                authentique.
              </p>
              <div className={styles.featuredMeta}>
                <span>14 mai 2026</span>
                <span className={styles.metaDot}>·</span>
                <span>10 min de lecture</span>
              </div>
              <Link
                to="/articles/evangile-sans-compromis"
                className="btn-primary"
              >
                Lire l'article
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path
                    d="M1 6.5h11M6.5 1l5.5 5.5-5.5 5.5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            GRILLE ARTICLES
        ══════════════════════════════════════ */}
        <section className={styles.articles} ref={artRef}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.sectionEyebrow}>Enseignements</p>
                <h2 className={styles.sectionTitle}>Derniers articles</h2>
              </div>
              <Link to="/articles" className="btn-outline">
                Tout voir
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path
                    d="M1 6h10M6 1l5 5-5 5"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </Link>
            </div>

            <div className={styles.articlesGrid}>
              {ARTICLES.map((a, i) => (
                <Link
                  key={a.id}
                  to={`/accueil/articles/${a.slug}`}
                  className={`${styles.artCard} ${artVisible ? styles.artCardIn : ""}`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  {/* Image article */}
                  <div className={styles.artImg}>
                    {/*
                      ⬇ PHOTO ARTICLE (miniature grille)
                      Dimensions : 600 × 400px — Format JPG
                      Voir descriptions dans données ARTICLES ci-dessus
                    */}
                    <img src={a.photo} alt={a.title} loading="lazy" />
                    <span className={styles.artCat}>{a.category}</span>
                  </div>
                  <div className={styles.artBody}>
                    <h3 className={styles.artTitle}>{a.title}</h3>
                    <p className={styles.artExcerpt}>{a.excerpt}</p>
                    <div className={styles.artFoot}>
                      <span>{a.date}</span>
                      <span className={styles.artRead}>{a.readTime} ↗</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            PODCASTS — Bande noire éditoriale
        ══════════════════════════════════════ */}
        <section className={styles.podcasts} ref={podRef}>
          <div className="container">
            <div
              className={`${styles.podcastsInner} ${podVisible ? styles.revealIn : ""}`}
            >
              {/* Colonne gauche : image + titre */}
              <div className={styles.podLeft}>
                {/*
                  ⬇ PHOTO PODCAST
                  ─────────────────────────────────────────────
                  Dimensions : 560 × 700px (portrait)
                  Format     : JPG, ambiance studio / micro professionnel /
                               présentateur en enregistrement, éclairage chaud
                  Emplacement : /public/images/podcast-cover.jpg
                */}
                <div className={styles.podImgWrap}>
                  <img
                    src="/images/podcast-cover.jpg"
                    alt="Podcast UGM"
                    className={styles.podImg}
                  />
                  <div className={styles.podImgOverlay} />
                  <div className={styles.podImgTag}>
                    <span className={styles.podLive} />
                    Nouveau · Épisode 042
                  </div>
                </div>
                <div className={styles.podHeading}>
                  <p
                    className={styles.sectionEyebrow}
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    Audio
                  </p>
                  <h2 className={styles.sectionTitle} style={{ color: "#fff" }}>
                    Podcasts
                    <br />
                    <em>UGM</em>
                  </h2>
                </div>
              </div>

              {/* Colonne droite : liste */}
              <div className={styles.podRight}>
                {PODCASTS.map((ep, i) => (
                  <Link
                    key={ep.id}
                    to={`/accueil/podcasts/${ep.slug}`}
                    className={styles.epRow}
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <span className={styles.epNum}>{ep.num}</span>
                    <div className={styles.epInfo}>
                      <span className={styles.epTitle}>{ep.title}</span>
                      <span className={styles.epMeta}>
                        {ep.duration} · {ep.date}
                      </span>
                    </div>
                    <button className={styles.playBtn} aria-label="Écouter">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                      >
                        <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
                      </svg>
                    </button>
                  </Link>
                ))}
                <Link to="/podcasts" className={styles.podAll}>
                  Tous les épisodes →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            ÉVÉNEMENTS
        ══════════════════════════════════════ */}
        <section className={styles.events} ref={evtRef}>
          <div className="container">
            <div className={styles.sectionHead}>
              <div>
                <p className={styles.sectionEyebrow}>Agenda</p>
                <h2 className={styles.sectionTitle}>Événements à venir</h2>
              </div>
              <Link to="/evenements" className="btn-outline">
                Voir l'agenda →
              </Link>
            </div>

            <div className={styles.eventsGrid}>
              {EVENTS.map((ev, i) => (
                <Link
                  key={ev.id}
                  to={`/accueil/evenements/${ev.slug}`}
                  className={`${styles.evCard} ${evtVisible ? styles.evCardIn : ""}`}
                  style={{ transitionDelay: `${i * 120}ms` }}
                >
                  {/*
                    ⬇ PHOTO ÉVÉNEMENT (voir descriptions dans données EVENTS ci-dessus)
                    Dimensions : 800 × 500px — Format JPG
                  */}
                  <div className={styles.evImg}>
                    <img src={ev.photo} alt={ev.title} loading="lazy" />
                    <span className={styles.evType}>{ev.type}</span>
                  </div>
                  <div className={styles.evBody}>
                    <p className={styles.evDate}>{ev.date}</p>
                    <h3 className={styles.evTitle}>{ev.title}</h3>
                    <p className={styles.evLieu}>📍 {ev.lieu}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            SECTION DONS — Pleine largeur épurée
        ══════════════════════════════════════ */}
        <section className={styles.donate} ref={donRef}>
          {/*
            ⬇ PHOTO DONS (optionnelle, arrière-plan)
            ─────────────────────────────────────────────
            Dimensions : 1920 × 700px — Format JPG
            Contenu    : main tenant une bougie / lever de soleil / foule en prière
            Emplacement : /public/images/donate-bg.jpg
            Si pas de photo : laisser le fond crème
          */}
          <div
            className={`container ${styles.donateInner} ${donVisible ? styles.revealIn : ""}`}
          >
            <div className={styles.donateText}>
              <div className={styles.rule} />
              <h2 className={styles.donateTitle}>
                Votre générosité
                <br />
                porte <em>l'Évangile</em>
              </h2>
              <p className={styles.donateSub}>
                Chaque contribution, aussi petite soit-elle, permet à des
                milliers de personnes d'accéder gratuitement à l'Évangile
                authentique.
              </p>
              <div className={styles.donateCtas}>
                <Link to="/dons" className={styles.donateBtn}>
                  Faire un don
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1v12M1 7h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </Link>
                <Link to="/a-propos" className="btn-outline">
                  Notre mission
                </Link>
              </div>
            </div>
            {/*
              ⬇ PHOTO DONS — image illustrative côté droit
              ─────────────────────────────────────────────
              Dimensions : 560 × 460px
              Contenu    : mains ouvertes / geste de don / communion fraternelle
              Emplacement : /public/images/donate-visual.jpg
            */}
            <div className={styles.donateVisual}>
              <img
                src="/images/donate-visual.jpg"
                alt="Soutenir le ministère"
              />
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════
            NEWSLETTER — Bande sobre
        ══════════════════════════════════════ */}
        <section className={styles.newsletter}>
          <div className={`container ${styles.newsletterInner}`}>
            <div>
              <h3 className={styles.nlTitle}>Restez connecté à l'Évangile</h3>
              <p className={styles.nlSub}>
                Articles, podcasts et événements directement dans votre boîte
                mail.
              </p>
            </div>
            <form
              className={styles.nlForm}
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="votre@email.com"
                className={styles.nlInput}
              />
              <button type="submit" className={styles.nlBtn}>
                S'abonner
              </button>
            </form>
          </div>
        </section>
      </div>
    </>
  );
}
