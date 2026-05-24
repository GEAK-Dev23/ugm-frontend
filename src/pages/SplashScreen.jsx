import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./SplashScreen.module.css";

/**
 * SplashScreen — "The Revelation"
 *
 * Séquence d'animation (6.5s totales) :
 * 1. Fond noir — silence (0–400ms)
 * 2. Flamme SVG se dessine (400–1400ms)
 * 3. "UNDILUTED" s'écrit lettre par lettre (1400–2300ms)
 * 4. "GOSPEL" s'écrit lettre par lettre (2300–2900ms)
 * 5. "MEDIA" s'écrit lettre par lettre (2900–3400ms)
 * 6. Trait lumineux s'étire sous le nom (3400–3900ms)
 * 7. Sous-titre apparaît + invite "Cliquer" (3900–4500ms)
 * 8. L'écran reste figé → attente du clic utilisateur
 * 9. Au clic : transition "rideau qui monte" → Home
 */
export default function SplashScreen() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [ready, setReady] = useState(false); // clic autorisé ?

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 400), // flamme
      setTimeout(() => setPhase(2), 1400), // UNDILUTED
      setTimeout(() => setPhase(3), 2300), // GOSPEL
      setTimeout(() => setPhase(4), 2900), // MEDIA
      setTimeout(() => setPhase(5), 3400), // trait
      setTimeout(() => setPhase(6), 3900), // sous-titre
      setTimeout(() => setReady(true), 4500), // clic ok
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleClick = () => {
    if (!ready) return;
    setExiting(true);
    setTimeout(() => navigate("/accueil"), 900);
  };

  return (
    <div
      className={`${styles.splash} ${exiting ? styles.exit : ""}`}
      onClick={handleClick}
      role="button"
      aria-label="Entrer sur le site"
    >
      {/* Grain cinématique */}
      <div className={styles.grain} />

      {/* Particules de lumière */}
      {phase >= 1 && (
        <div className={styles.particles}>
          {Array.from({ length: 12 }).map((_, i) => (
            <span
              key={i}
              className={styles.particle}
              style={{
                "--i": i,
                "--angle": `${(i / 12) * 360}deg`,
                "--dist": `${80 + Math.random() * 120}px`,
                "--delay": `${i * 0.08}s`,
              }}
            />
          ))}
        </div>
      )}

      <div className={styles.center}>
        {/* ── Flamme SVG ── */}
        <div
          className={`${styles.flameWrap} ${phase >= 1 ? styles.flameIn : ""}`}
        >
          <div className={styles.halo} />
          <svg
            className={styles.flameSvg}
            viewBox="0 0 48 68"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              className={`${styles.flamePath} ${phase >= 1 ? styles.flameDrawn : ""}`}
              d="M24 64 C8 54 2 40 6 27 C9 16 18 13 16 4 C20 11 18 20 22 24 C24 13 29 9 31 2 C36 13 32 24 37 30 C43 37 44 47 40 56 C36 63 29 65 24 64Z"
              fill="url(#flameGrad)"
            />
            <defs>
              <linearGradient
                id="flameGrad"
                x1="24"
                y1="64"
                x2="24"
                y2="2"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#f83700" />
                <stop offset="45%" stopColor="#f9ca22" />
                <stop offset="100%" stopColor="#fff8e0" stopOpacity="0.95" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* ── Texte principal ── */}
        <div className={styles.textBlock}>
          {/* UNDILUTED */}
          <div className={`${styles.word} ${styles.wordUndiluted}`}>
            {"UNDILUTED".split("").map((l, i) => (
              <span
                key={i}
                className={`${styles.letter} ${phase >= 2 ? styles.letterIn : ""}`}
                style={{ "--delay": `${i * 0.07}s` }}
              >
                {l}
              </span>
            ))}
          </div>

          {/* GOSPEL */}
          <div className={`${styles.word} ${styles.wordGospel}`}>
            {"GOSPEL".split("").map((l, i) => (
              <span
                key={i}
                className={`${styles.letter} ${styles.letterFlame} ${phase >= 3 ? styles.letterIn : ""}`}
                style={{ "--delay": `${i * 0.09}s` }}
              >
                {l}
              </span>
            ))}
          </div>

          {/* MEDIA */}
          <div className={`${styles.word} ${styles.wordMedia}`}>
            {"MEDIA".split("").map((l, i) => (
              <span
                key={i}
                className={`${styles.letter} ${styles.letterThin} ${phase >= 4 ? styles.letterIn : ""}`}
                style={{ "--delay": `${i * 0.08}s` }}
              >
                {l}
              </span>
            ))}
          </div>

          {/* Trait lumineux */}
          <div className={`${styles.rule} ${phase >= 5 ? styles.ruleIn : ""}`}>
            <div className={styles.ruleDot} />
          </div>

          {/* Sous-titre + invite */}
          <div className={`${styles.sub} ${phase >= 6 ? styles.subIn : ""}`}>
            <p className={styles.subText}>
              L'Évangile · Sans dilution · Sans compromis
            </p>
            {ready && (
              <div className={styles.clickHint}>
                <span className={styles.clickRing} />
                <span className={styles.clickLabel}>Toucher pour entrer</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Coin bas gauche — verset */}
      <div className={`${styles.verse} ${phase >= 6 ? styles.verseIn : ""}`}>
        <span>« Car je n'ai pas honte de l'Évangile »</span>
        <cite>Romains 1:16</cite>
      </div>

      {/* Coin bas droit — année */}
      <div className={`${styles.year} ${phase >= 6 ? styles.yearIn : ""}`}>
        2026
      </div>
    </div>
  );
}
