import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import type { Plant } from './types.ts';

const samplePlants: Plant[] = [
  {
    id: 1,
    name: "Monstera Deliciosa",
    scientific: "Monstera deliciosa",
    difficulty: "Medium",
    light: "Bright",
    water: "Moderate",
    rarity: "Uncommon",
    description: "Known for its iconic split leaves and tropical look."
  },
  {
    id: 2,
    name: "Pilea peperomioides",
    scientific: "Pilea peperomioides",
    difficulty: "Easy",
    light: "Bright",
    water: "Moderate",
    rarity: "Common",
    description: "Coin-shaped leaves easy to propagate."
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);