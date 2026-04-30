# FastID v2.0 - Studio CIP

**FastID** est un studio web interactif de génération de Certificat d'Identification Personnelle (CIP), conçu principalement comme un prototype (POC) pour simuler des documents d'identité au format officiel (carte de crédit ID-1 : 85.6mm x 53.98mm).

![FastID Preview](./public/icon.png)

##  Fonctionnalités Principales

- **Édition en Temps Réel** : Un panneau latéral complet permet de saisir les informations (Nom, Prénoms, NPI, Filiation) et d'observer le rendu instantanément.
- **Aperçu Dynamique** : Vue détaillée avec un zoom réglable (de 50% à 250%) pour inspecter la maquette.
- **Génération de QR Code** : Le numéro NPI est converti automatiquement en QR code scanable.
- **Exportation Image Haute Qualité** : Grâce à `html2canvas`, la maquette peut être exportée en PNG avec une haute résolution prête pour l'impression ou le maquettage.
- **100% Côté Client (Stateless)** : Aucune donnée personnelle n'est envoyée vers un serveur. Tout est géré par votre navigateur web.

##  Stack Technique

- **React 19** : Bibliothèque d'interface utilisateur.
- **Vite** : Outil de construction (bundler) ultra-rapide.
- **HTML2Canvas** : Moteur de rendu DOM vers Canvas pour l'exportation d'images.
- **Lucide React** : Icônes vectorielles.
- **CSS Vanilla** : Un système de style sur-mesure pour respecter strictement les dimensions millimétrées.

##  Installation & Lancement

Prérequis : [Node.js](https://nodejs.org/) installé sur votre machine.

1. **Cloner ou télécharger** ce dépôt.
2. **Installer les dépendances** :
   ```bash
   npm install
   ```
3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```
4. Ouvrez votre navigateur sur `http://localhost:3000` (ou l'URL fournie dans le terminal).

##  Avertissement Légal & Responsabilité

**Ce projet est strictement destiné à un usage éducatif, de test ou de maquettage UI.** 

Les "cartes" générées par ce studio n'ont **aucune valeur légale, juridique ou officielle**. Elles comportent des filigranes spécifiques pour éviter toute confusion avec de véritables documents. Toute tentative d'utiliser ces documents générés en les présentant comme authentiques constitue un délit grave de falsification (faux et usage de faux). 

L'auteur du projet se décharge de toute responsabilité en cas d'utilisation illégale, frauduleuse ou malveillante de ce code. 

##  Licence
Ce projet est fourni "tel quel", sans aucune garantie. Veuillez lire la page de Politique et Mentions Légales interne à l'application avant utilisation.