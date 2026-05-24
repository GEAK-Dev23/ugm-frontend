import { Outlet, NavLink } from 'react-router-dom'
import styles from './MemberLayout.module.css'

const MEMBER_NAV = [
  { label: 'Tableau de bord', path: '/espace-membre',         icon: '⊞' },
  { label: 'Mon profil',      path: '/espace-membre/profil',  icon: '◎' },
  { label: 'Premium',         path: '/espace-membre/premium', icon: '★' },
  { label: 'Mes favoris',     path: '/espace-membre/favoris', icon: '♡' },
]

function MemberLayout() {
  return (
    <div className={styles.wrapper}>

      {/* ── Sidebar membre ── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.avatar}>M</div>
          <div>
            <p className={styles.userName}>Membre</p>
            <p className={styles.userPlan}>Plan gratuit</p>
          </div>
        </div>

        <nav className={styles.sideNav}>
          {MEMBER_NAV.map(({ label, path, icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/espace-membre'}
              className={({ isActive }) =>
                isActive
                  ? `${styles.sideLink} ${styles.sideLinkActive}`
                  : styles.sideLink
              }
            >
              <span className={styles.sideIcon}>{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.upgradeBanner}>
          <p>Accède à tous les contenus exclusifs</p>
          <NavLink to="/espace-membre/premium" className="btn btn--accent">
            Passer Premium
          </NavLink>
        </div>
      </aside>

      {/* ── Contenu principal ── */}
      <main className={styles.content}>
        <Outlet />
      </main>

    </div>
  )
}

export default MemberLayout
