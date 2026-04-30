import React from 'react';

/**
 * Composant EditorPanel : Formulaire de saisie pour modifier les données du certificat.
 */
export default function EditorPanel({ data, onChange }) {
  // Gestionnaire de changement générique pour les champs de texte
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange(name, value);
  };

  // Gestionnaire spécifique pour l'upload de la photo de profil (conversion en base64)
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange('photo', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="editor-sidebar-content">
      <div className="form-section">
        <h3>Informations Personnelles</h3>
        <div className="form-group">
          <label>Photo d'identité</label>
          <input type="file" accept="image/*" onChange={handlePhotoChange} />
        </div>
        <div className="form-group">
          <label>Nom</label>
          <input type="text" name="nom" value={data.nom} onChange={handleChange} placeholder="e.g. MIGAN" />
        </div>
        <div className="form-group">
          <label>Prénom(s)</label>
          <input type="text" name="prenoms" value={data.prenoms} onChange={handleChange} placeholder="e.g. ISSA BABATUNDE AIME" />
        </div>
        <div className="form-group">
          <label>Date de naissance</label>
          <input type="text" name="dateNaissance" value={data.dateNaissance} onChange={handleChange} placeholder="e.g. 13 septembre 2006" />
        </div>
        <div className="form-group">
          <label>Lieu de naissance</label>
          <input type="text" name="lieuNaissance" value={data.lieuNaissance} onChange={handleChange} placeholder="e.g. PORTO-NOVO" />
        </div>
        <div className="form-group">
          <label>Nationalité</label>
          <input type="text" name="nationalite" value={data.nationalite} onChange={handleChange} placeholder="e.g. BENIN" />
        </div>
        <div className="form-group">
          <label>Numéro de téléphone</label>
          <input type="text" name="telephone" value={data.telephone} onChange={handleChange} placeholder="e.g. +229 0156103458" />
        </div>
      </div>

      <div className="form-section">
        <h3>Adresse et Famille</h3>
        <div className="form-group">
          <label>Adresse de résidence</label>
          <textarea 
            name="adresse" 
            value={data.adresse} 
            onChange={handleChange} 
            rows="4"
            placeholder="Com, Arr, Qt, Lieu..."
          />
        </div>
        <div className="form-group">
          <label>Nom du Père</label>
          <input type="text" name="pere" value={data.pere} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Nom de la Mère</label>
          <input type="text" name="mere" value={data.mere} onChange={handleChange} />
        </div>
      </div>

      <div className="form-section">
        <h3>Identifiants Système</h3>
        <div className="form-group">
          <label>NPI (Numéro Personnel d'Identification)</label>
          <input type="text" name="npi" value={data.npi} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Numéro de Certificat</label>
          <input type="text" name="numCert" value={data.numCert} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Date d'expiration</label>
          <input type="text" name="expiration" value={data.expiration} onChange={handleChange} />
        </div>
      </div>
    </div>
  );
}
