import React from 'react';
import { ArrowLeft, ShieldAlert, FileText } from 'lucide-react';
import FaqItem from '../components/FaqItem';
import '../styles/politique.css';

export default function Politique({ onBack }) {
  return (
    <div className="politique-page">
      <nav className="politique-navbar">
        {onBack && (
          <button 
            className="politique-back-btn" 
            onClick={onBack}
          >
            <ArrowLeft size={18} /> Retour à l'éditeur
          </button>
        )}
      </nav>

      <div className="politique-container">
        {/* Colonne de gauche : Contenu Légal */}
        <div className="politique-main-content">
          <header className="politique-header">
            <h1 className="politique-title">
              Politique & Mentions Légales
            </h1>
            <p className="politique-subtitle">
              Lisez attentivement ces informations avant d'utiliser le studio.
            </p>
          </header>

          <div className="politique-alert-box">
            <p className="politique-alert-text">
              Ce logiciel génère des maquettes visuelles à des fins de test. L'utilisation frauduleuse des images générées est punie par la loi.
            </p>
          </div>

          <section className="politique-section">
            <h2 className="politique-section-title">1. Désengagement de responsabilité</h2>
            <p className="politique-text">
              Le projet <strong>FastID</strong> est un outil de démonstration technique (POC) visant à illustrer le placement d'éléments graphiques pour des documents au format carte de crédit (ID-1).
            </p>
            <p className="politique-text">
              En tant qu'utilisateur, vous acceptez que le créateur, les contributeurs et l'hébergeur de cet outil ne peuvent être tenus responsables de l'utilisation que vous ferez des fichiers générés. La falsification de documents d'identité officiels est un délit grave. 
            </p>
          </section>

          <section className="politique-section">
            <h2 className="politique-section-title">2. Traitement des données</h2>
            <p className="politique-text">
              Cette application web est "stateless" côté serveur. Cela signifie que toutes les opérations (saisie, génération d'image, ajout de photo) sont effectuées <strong>exclusivement par votre navigateur web</strong> (via Javascript).
            </p>
            <p className="politique-text">
              Vos données personnelles, noms, numéros NPI ou photographies ne quittent jamais votre appareil et ne sont envoyés à aucune base de données.
            </p>
          </section>

          <section className="politique-section">
            <h2 className="politique-section-title">3. Propriété intellectuelle</h2>
            <p className="politique-text">
              Le design des cartes générées s'inspire de modèles publics mais intègre des filigranes et des mentions "PROTOTYPE" pour éviter toute confusion avec de véritables documents officiels. Vous n'êtes pas autorisé à modifier le code pour retirer ces avertissements de sécurité.
            </p>
          </section>
        </div>

        {/* Colonne de droite : FAQ */}
        <aside className="politique-sidebar">
          <h3 className="politique-sidebar-title">
            Questions Fréquentes
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <FaqItem 
              question="Est-ce que mes données sont sauvegardées ?" 
              answer="Non, vos données ne sont sauvegardées sur aucun serveur. Si vous utilisez le bouton 'Sauvegarder', elles sont uniquement stockées dans le cache de votre propre navigateur." 
            />
            <FaqItem 
              question="Le QR Code généré est-il officiel ?" 
              answer="Le QR Code est simplement généré à partir de la valeur NPI que vous saisissez dans le formulaire. Il n'est pas lié à une base de données gouvernementale." 
            />
            <FaqItem 
              question="Pourquoi le filigrane ne peut être retiré ?" 
              answer="Pour des raisons légales et de sécurité. Cet outil n'est pas destiné à la fraude, le filigrane garantit qu'il s'agit d'une simulation." 
            />
            <FaqItem 
              question="Le document a-t-il une valeur légale ?" 
              answer="Absolument aucune. Ce n'est qu'une image PNG générée par votre navigateur web (un dessin) qui n'a ni validité ni valeur administrative." 
            />
          </div>
        </aside>
      </div>
    </div>
  );
}