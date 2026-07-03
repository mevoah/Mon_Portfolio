/**
 * ============================================================
 * APP.TSX — Point d'entrée de l'application
 * ============================================================
 * Ce fichier configure le routeur React Router.
 * Chaque élément du menu correspond à une "route" (une page).
 * Toutes les pages partagent le même Layout (Navbar + Footer).
 *
 * Routes disponibles :
 *   /          → Page d'accueil (HomePage)
 *   /about     → Page À propos (AboutPage)
 *   /skills    → Page Compétences (SkillsPage)
 *   /projects  → Page Projets (ProjectsPage)
 *   /contact   → Page Contact (ContactPage)
 *   /taskboard → Tableau des Tâches (TaskBoard)
 * ============================================================
 */

// Import du système de routage de React
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// Import du layout commun (navbar + footer)
import Layout from './components/Layout';

// Import des pages du site
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import SkillsPage from './pages/SkillsPage';
import ProjectsPage from './pages/ProjectsPage';
import ContactPage from './pages/ContactPage';

// 1. IMPORTATION du nouveau composant TaskBoard
// Ajustez le chemin ('../components/TaskBoard' ou '../pages/TaskBoard') selon l'emplacement exact de votre fichier
import TaskBoard from './components/TaskBoard'; 

/**
 * Définition des routes de l'application.
 * Chaque route est un objet avec :
 *   - path : l'URL de la page
 *   - element : le composant React à afficher
 *
 * Layout est le parent commun. Ses enfants sont injectés
 * à l'emplacement du <Outlet /> défini dans Layout.tsx.
 */
const router = createBrowserRouter([
  {
    path: '/', // Racine du site
    element: <Layout />,
    children: [
      {
        index: true, // Page affichée par défaut à la racine /
        element: <HomePage />,
      },
      {
        path: 'about', // Page À propos → /about
        element: <AboutPage />,
      },
      {
        path: 'skills', // Page Compétences → /skills
        element: <SkillsPage />,
      },
      {
        path: 'projects', // Page Projets → /projects
        element: <ProjectsPage />,
      },
      {
        path: 'contact', // Page Contact → /contact
        element: <ContactPage />,
      },
      // 2. AJOUT de la route pour le Tableau des Tâches → /taskboard
      {
        path: 'taskboard',
        element: <TaskBoard />,
      },
    ],
  },
]);

/**
 * Composant App principal.
 * Il fournit le routeur à l'ensemble de l'application.
 */
export default function App() {
  return <RouterProvider router={router} />;
}