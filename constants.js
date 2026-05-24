// ── API ──────────────────────────────────────────────────────
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1'

// ── Navigation principale ────────────────────────────────────
export const NAV_LINKS = [
  { label: { fr: 'Accueil',      en: 'Home'      }, path: '/'           },
  { label: { fr: 'Articles',     en: 'Articles'  }, path: '/articles'   },
  { label: { fr: 'Podcasts',     en: 'Podcasts'  }, path: '/podcasts'   },
  { label: { fr: 'Vidéos',       en: 'Videos'    }, path: '/videos'     },
  { label: { fr: 'Live',         en: 'Live'      }, path: '/live'       },
  { label: { fr: 'Événements',   en: 'Events'    }, path: '/evenements' },
  { label: { fr: 'Boutique',     en: 'Shop'      }, path: '/boutique'   },
  { label: { fr: 'Dons',         en: 'Donate'    }, path: '/dons'       },
]

// ── Langues disponibles ──────────────────────────────────────
export const LANGUAGES = [
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'en', label: 'English',  flag: '🇬🇧' },
]

// ── Réseaux sociaux ──────────────────────────────────────────
export const SOCIAL_LINKS = [
  { platform: 'youtube',   url: 'https://youtube.com/@undilutedgospelmedia'  },
  { platform: 'facebook',  url: 'https://facebook.com/undilutedgospelmedia'  },
  { platform: 'instagram', url: 'https://instagram.com/undilutedgospelmedia' },
  { platform: 'twitter',   url: 'https://twitter.com/undilutedgospel'        },
]

// ── Catégories de contenu ────────────────────────────────────
export const CONTENT_CATEGORIES = [
  'Évangélisation', 'Prédication', 'Témoignage',
  'Louange', 'Prière', 'Formation', 'Actualité'
]

// ── Pagination ───────────────────────────────────────────────
export const PAGE_SIZE = 12

// ── Tokens JWT ───────────────────────────────────────────────
export const TOKEN_KEY    = 'ugm_access_token'
export const REFRESH_KEY  = 'ugm_refresh_token'
