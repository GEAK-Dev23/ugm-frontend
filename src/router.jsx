import { createBrowserRouter } from "react-router-dom";

// Splash
import SplashScreen from "./pages/SplashScreen";

// Layout
import Layout from "./components/layout/Layout";
import MemberLayout from "./components/layout/MemberLayout";

// Guard
import AuthGuard from "./components/member/AuthGuard";

// Pages publiques
import Home from "./pages/public/Home";
import Articles from "./pages/public/Articles";
import ArticleDetail from "./pages/public/ArticleDetail";
import Podcasts from "./pages/public/Podcasts";
import PodcastDetail from "./pages/public/PodcastDetail";
import Videos from "./pages/public/Videos";
import VideoDetail from "./pages/public/VideoDetail";
import Live from "./pages/public/Live";
import Events from "./pages/public/Events";
import EventDetail from "./pages/public/EventDetail";
import Donate from "./pages/public/Donate";
import About from "./pages/public/About";
import Contact from "./pages/public/Contact";

// Auth
import Login from "./pages/member/Login";
import Register from "./pages/member/Register";
import ForgotPassword from "./pages/member/ForgotPassword";

// Espace membres
import Dashboard from "./pages/member/Dashboard";
import Profil from "./pages/member/Profil";
import Premium from "./pages/member/Premium";
import Favoris from "./pages/member/Favoris";

// Boutique
import Catalogue from "./pages/shop/Catalogue";
import Produit from "./pages/shop/Produit";
import Panier from "./pages/shop/Panier";
import Checkout from "./pages/shop/Checkout";
import Confirmation from "./pages/shop/Confirmation";

// 404
import NotFound from "./pages/NotFound";

const router = createBrowserRouter([
  // ── Splash — route racine "/" ──────────────────────────────
  {
    path: "/",
    element: <SplashScreen />,
  },

  // ── Site principal — toutes les pages dans le Layout ──────
  {
    path: "/accueil",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "articles", element: <Articles /> },
      { path: "articles/:slug", element: <ArticleDetail /> },
      { path: "podcasts", element: <Podcasts /> },
      { path: "podcasts/:slug", element: <PodcastDetail /> },
      { path: "videos", element: <Videos /> },
      { path: "videos/:slug", element: <VideoDetail /> },
      { path: "live", element: <Live /> },
      { path: "evenements", element: <Events /> },
      { path: "evenements/:slug", element: <EventDetail /> },
      { path: "dons", element: <Donate /> },
      { path: "a-propos", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "connexion", element: <Login /> },
      { path: "inscription", element: <Register /> },
      { path: "mot-de-passe", element: <ForgotPassword /> },
      { path: "boutique", element: <Catalogue /> },
      { path: "boutique/:slug", element: <Produit /> },
      { path: "panier", element: <Panier /> },
      { path: "commande", element: <Checkout /> },
      { path: "commande/confirmation", element: <Confirmation /> },
    ],
  },

  // ── Espace membres ─────────────────────────────────────────
  {
    path: "/espace-membre",
    element: (
      <AuthGuard>
        <MemberLayout />
      </AuthGuard>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: "profil", element: <Profil /> },
      { path: "premium", element: <Premium /> },
      { path: "favoris", element: <Favoris /> },
    ],
  },

  // ── 404 ────────────────────────────────────────────────────
  { path: "*", element: <NotFound /> },
]);

export default router;
