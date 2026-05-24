import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center',
                  justifyContent:'center', minHeight:'80vh', textAlign:'center',
                  padding: '2rem' }}>
      <h1 style={{ fontSize:'6rem', color:'#f83700', fontWeight:900, lineHeight:1 }}>404</h1>
      <h2 style={{ color:'#06153e', margin:'1rem 0' }}>Page introuvable</h2>
      <p style={{ color:'#616161', marginBottom:'2rem' }}>
        Cette page n'existe pas ou a été déplacée.
      </p>
      <Link to="/" style={{ background:'#f83700', color:'#fff', padding:'12px 28px',
                             borderRadius:8, fontWeight:600, textDecoration:'none' }}>
        Retour à l'accueil
      </Link>
    </div>
  )
}
export default NotFound
