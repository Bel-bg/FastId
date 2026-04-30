import React, { useState } from 'react';
import Editor from './pages/Editor';
import Politique from './pages/politique';
import './styles/App.css';

/**
 * FastID v2.0 - Application de génération de Certificat d'Identification Personnelle (CIP)
 * Ce composant sert de routeur principal.
 */
export default function App() {
  const [showPolitique, setShowPolitique] = useState(false);

  // Routage basique
  if (showPolitique) {
    return <Politique onBack={() => setShowPolitique(false)} />;
  }

  return <Editor onShowPolitique={() => setShowPolitique(true)} />;
}
