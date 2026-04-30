import React, { forwardRef } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  InfoField,
  CardHeader,
  FiliationBlock,
  NpiHeader,
  IdentitySection,
} from "./CardElements";

/**
 * Composant CardPreview : Affiche la carte au format officiel CIP (85.6 x 53.98 mm).
 * Gère dynamiquement le mode export (page A4) ou preview (carte seule).
 */
const CardPreview = forwardRef(({ data }, ref) => {
  const displayValue = (val) => val || "---";

  const {
    nom,
    prenoms,
    dateNaissance,
    lieuNaissance,
    nationalite,
    telephone,
    adresse,
    pere,
    mere,
    npi,
    numCert,
    expiration,
    photo,
  } = data;

  // La référence est attachée directement à la carte pour un export précis
  return (
    <div className="id-card" ref={ref}>
        {/* Filigranes de sécurité en arrière-plan */}
        <div className="watermark-container">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className={`watermark wm-${i}`} />
          ))}
        </div>

        <div className="card-inner">
          <CardHeader />
          <div className="horizontal-divider" />

          {/* Numéros d'identification (Certificat et NPI) */}
          <NpiHeader numCert={numCert} npi={npi} />

          <div className="card-body">
            {/* Sections Gauche & Centre (Code-barres, Photo, Identité) */}
            <IdentitySection numCert={numCert} photo={photo} />

            <div className="info-fields">
              <InfoField label="Nom" value={nom} />
              <InfoField label="Prénom (s)" value={prenoms} />
              <InfoField label="Date de naissance" value={dateNaissance} />
              <div className="field">
                <span className="f-label">Lieu de naissance :</span>
                <span className="f-value">
                  <span style={{ fontWeight: "normal" }}>Com. : </span>
                  {displayValue(lieuNaissance)}
                </span>
              </div>
              <InfoField label="Nationalité" value={nationalite} />
              <InfoField label="Numéro de téléphone" value={telephone} />
            </div>

            {/* Code QR à droite lié au NPI */}
            <div className="qr-section">
              <QRCodeSVG value={npi || "00000"} size={60} level="H" />
            </div>
          </div>

          {/* Adresse de résidence */}
          <div className="section-group">
            <span className="section-title">Adresse de résidence</span>
            <div className="section-content">{displayValue(adresse)}</div>
          </div>

          {/* Filiation (Parents) */}
          <FiliationBlock father={pere} mother={mere} />

          {/* Pied de page (Signature, ANIP, Expiration) */}
          <footer className="card-footer">
            {/* <div className="signature-titulaire">
              <span>TITULAIRE |</span>
              <img
                src="https://api.signatureit.io/v1/signature/generate?name=Sign&color=blue"
                alt="Sig"
                className="sig-img"
              />
            </div>
            <div className="anip-seal-container">
              <p className="anip-text-logo">ANIP</p>
              <div className="seal-blue-stamp"></div>
            </div> */}
            <div className="expiration-bottom">
              Expire le :{" "}
              <span className="exp-red">{displayValue(expiration)}</span>
            </div>
          </footer>
      </div>
    </div>
  );
});

export default CardPreview;
