import React, { useState, useRef } from "react";
import html2canvas from "html2canvas";
import {
  Save,
  CreditCard,
  LayoutDashboard,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import WelcomeModal from "../components/WelcomeModal";
import EditorPanel from "../components/EditorPanel";
import CardPreview from "../components/CardPreview";
import logo from "../../public/icon.png";

export default function Editor({ onShowPolitique }) {
  const [showWelcome, setShowWelcome] = useState(true);
  const [zoom, setZoom] = useState(1.0);
  const imageRef = useRef();

  const [cardData, setCardData] = useState(() => {
    const saved = localStorage.getItem("fastid_session_data");
    return saved
      ? JSON.parse(saved)
      : {
          nom: "",
          prenoms: "",
          dateNaissance: "",
          lieuNaissance: "",
          nationalite: "",
          telephone: "",
          adresse: "",
          pere: "",
          mere: "",
          npi: "",
          numCert: "",
          expiration: "",
          photo: "",
        };
  });

  const handleUpdate = (field, value) => {
    setCardData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    localStorage.setItem("fastid_session_data", JSON.stringify(cardData));
    alert("Vos modifications ont été sauvegardées.");
  };

  const exportLegalWarning = () => {
    return window.confirm(
      "AVERTISSEMENT DE TEST :\n\n" +
        "Ce document est une simulation générée par FastID.\n" +
        "Il ne possède AUCUNE valeur juridique ou officielle.\n\n" +
        "Voulez-vous télécharger ce prototype pour test ?",
    );
  };

  const handleExportImage = async () => {
    if (!exportLegalWarning()) {
      return;
    }

    if (!imageRef.current) {
      alert("Impossible de trouver le canevas de la carte à exporter.");
      return;
    }

    try {
      const canvas = await html2canvas(imageRef.current, {
        scale: 4, // Amélioration de la netteté de l'image
        backgroundColor: null, // Fond transparent si la carte a déjà un fond (ou blanc par défaut)
        useCORS: true,
        logging: false,
      });

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `CIP_PROTOTYPE_${cardData.nom || "CARTE"}.png`;
      link.click();
    } catch (error) {
      console.error(error);
      alert("Erreur lors de l'export de l'image. Veuillez réessayer.");
    }
  };

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 2.5));
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.5));

  return (
    <div className="studio-container">
      {showWelcome && <WelcomeModal onConfirm={() => setShowWelcome(false)} onShowPolitique={onShowPolitique} />}

      <header className="top-menu">
        <div className="logo-section">
          <img src={logo} alt="logo" style={{ width: "40px", height: "40px" }} />
          <span style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
            FastID <span className="logo-version">v2.0</span>
          </span>
        </div>

        <div
          className="zoom-controls-wrapper"
          style={{ flex: 1, display: "flex", justifyContent: "center" }}
        >
          <div className="zoom-controls">
            <button className="zoom-btn" onClick={handleZoomOut} title="Zoom -">
              <ZoomOut size={16} />
            </button>
            <div className="zoom-value">{Math.round(zoom * 100)}%</div>
            <button className="zoom-btn" onClick={handleZoomIn} title="Zoom +">
              <ZoomIn size={16} />
            </button>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn btn-outline" onClick={handleSave}>
            <Save size={16} /> Sauvegarder
          </button>
          <button className="btn btn-primary" onClick={handleExportImage}>
            <Save size={16} /> Exporter Image
          </button>
        </div>
      </header>

      <main className="main-studio">
        <aside className="editor-sidebar">
          <EditorPanel data={cardData} onChange={handleUpdate} />
          <div className="sidebar-footer">
            <button 
              onClick={onShowPolitique}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-color)',
                textDecoration: 'underline',
                fontSize: '0.75rem',
                cursor: 'pointer',
                marginTop: '0.5rem',
                padding: 0
              }}
            >
              Mentions Légales & Politique de confidentialité
            </button>
          </div>
        </aside>

        <div className="preview-area">
          <div className="preview-grid-bg"></div>

          <div className="image-export-wrapper" aria-hidden="true">
            <CardPreview data={cardData} ref={imageRef} isExporting={false} />
          </div>

          <div
            className="preview-container"
            style={{
              transform: `scale(${zoom})`,
              transition: "transform 0.2s ease",
            }}
          >
            <div
              style={{
                marginBottom: "1.5rem",
                color: "#64748b",
                fontSize: "0.8rem",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                fontWeight: "700",
                textTransform: "uppercase",
              }}
            >
              <LayoutDashboard size={14} /> Aperçu dynamique
            </div>

            <CardPreview data={cardData} />

            <p
              style={{
                marginTop: "2rem",
                textAlign: "center",
                color: "#94a3b8",
                fontSize: "0.75rem",
                maxWidth: "400px",
                margin: "2rem auto 0",
              }}
            >
              Note : Le format affiché est le format réel (85.6mm x 53.98mm).
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}