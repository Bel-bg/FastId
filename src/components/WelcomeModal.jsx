import React from 'react';

export default function WelcomeModal({ onConfirm, onShowPolitique }) {

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Bienvenue sur FastID</h2>
        <p>
          Créez vos certificats officiels en quelques secondes. Personnalisez, prévisualisez et exportez au format PDF haute fidélité.
        </p>

        <button className="btn btn-primary btn-large" onClick={onConfirm}>
          C'est parti !
        </button>

        <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #f1f5f9', width: '100%' }}>
          <p 
            style={{ margin: 0, fontSize: '0.75rem', color: '#94a3b8', cursor: 'pointer', textDecoration: 'underline' }} 
            onClick={onShowPolitique} 
          >
            Besoin d'aide ? Consultez notre politique de confidentialité
          </p>
        </div>
      </div>
    </div>
  );
}
