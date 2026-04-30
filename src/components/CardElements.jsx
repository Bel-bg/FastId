import React from "react";

/**
 * Composant Helper pour afficher une ligne d'information sur la carte.
 */
export const InfoField = ({ label, value }) => (
  <div className="field">
    <span className="f-label">{label} :</span>
    <span className="f-value">{value || "---"}</span>
  </div>
);

/**
 * Composant pour l'en-tête officiel de la carte.
 */
export const CardHeader = () => (
  <header className="card-header">
    <img
      src="/logogauche.png"
      alt="Emblème Gauche"
      className="header-logo-side"
    />
    <div className="header-center">
      <h1>REPUBLIQUE DU BENIN</h1>
      <div className="underline">
        <div className="ul-green"></div>
        <div className="ul-yellow"></div>
        <div className="ul-red"></div>
      </div>
      <h2>CERTIFICAT D'IDENTIFICATION PERSONNELLE</h2>
    </div>
    <img src="/logo.png" alt="Blason Benin" className="header-logo-side" />
  </header>
);

/**
 * Composant pour le bloc du numéro personnel d'identification (NPI).
 */
export const NpiHeader = ({ numCert, npi }) => (
  <div className="id-numbers-row">
    <div>
      <span className="label-bold">N° </span>
      <span className="label-num">{numCert || "---"}</span>
    </div>
    <div style={{ textAlign: "right", justifyContent: "flex-end" }}>
      <span className="label-bold" style={{ textDecoration: "underline" }}>
        Numéro Personnel d'Identification :
      </span>
      <span className="npi-text">{npi || "---"}</span>
    </div>
  </div>
);

/**
 * Composant pour la zone de photo et code-barres.
 */
export const IdentitySection = ({ numCert, photo }) => {
  const defaultPhoto = "https://via.placeholder.com/200x300?text=PHOTO";
  return (
    <>
      {/* <div className="barcode-vertical-container">
        <img
          src={`https://bwipjs-api.metafloor.com/?bcid=code128&text=${numCert || "00000"}&scaleX=1&scaleY=1&includetext=false`}
          alt=""
          className="barcode-vertical-img"
        />
      </div> */}
      <div className="photo-container">
        <img
          src={photo || defaultPhoto}
          alt="Portrait"
          referrerPolicy="no-referrer"
        />
      </div>
    </>
  );
};

/**
 * Composant pour le bloc de filiation.
 */
export const FiliationBlock = ({ father, mother }) => (
  <div className="section-group">
    <span className="section-title">Filiation</span>
    <div className="section-content">
      <div className="filiation-line">
        <span>
          <span className="label-bold">Père :</span>
          <span className="label-text">{father || ""}</span>
        </span>
        <span>
          <span className="label-bold">Mère :</span>{" "}
          <span className="label-text">{mother || ""}</span>
        </span>
      </div>
    </div>
  </div>
);
