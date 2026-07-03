/**
 * ============================================================
 * MAIN.TSX — Fichier d'entrée React
 * ============================================================
 * Ce fichier est le point de départ de l'application côté client.
 * Il crée la racine React et y rend le composant App.
 * ============================================================
 */

// Import du mode strict de React (aide à détecter les problèmes)
import { StrictMode } from "react";

// Import de la fonction createRoot pour React 18+
import { createRoot } from "react-dom/client";

// Import des styles globaux (Tailwind + custom CSS)
import "./index.css";

// Import du composant App qui contient le routeur
import App from "./App";

/**
 * Création de la racine React sur l'élément HTML #root
 * puis rendu du composant App dans un StrictMode.
 */
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
