// App.jsx est le point d'entrée logique si tu n'utilises pas createBrowserRouter.
// Dans ce projet on utilise RouterProvider dans main.jsx,
// donc App.jsx sert de composant racine global si besoin d'y ajouter
// des providers globaux (ex: Toasts, Modals, ThemeProvider).

import { Outlet } from 'react-router-dom'
import Toast from './components/ui/Toast'

function App() {
  return (
    <>
      <Outlet />
      <Toast />
    </>
  )
}

export default App
