import useAuthStore from '../../store/authStore'
import styles from './LangToggle.module.css'

function LangToggle() {
  const lang    = useAuthStore((s) => s.lang) || 'fr'
  const setLang = useAuthStore((s) => s.setLang)

  return (
    <div className={styles.toggle}>
      <button
        className={lang === 'fr' ? `${styles.btn} ${styles.active}` : styles.btn}
        onClick={() => setLang('fr')}
      >
        FR
      </button>
      <span className={styles.sep}>|</span>
      <button
        className={lang === 'en' ? `${styles.btn} ${styles.active}` : styles.btn}
        onClick={() => setLang('en')}
      >
        EN
      </button>
    </div>
  )
}

export default LangToggle
