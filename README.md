# Products App 🛍️

Une application web moderne de gestion de produits construite avec **React** et **TypeScript**, offrant une interface intuitive pour créer, lire, mettre à jour et supprimer des produits.

## 📋 Table des matières

- [À propos](#à-propos)
- [Technologies utilisées](#technologies-utilisées)
- [Versions requises](#versions-requises)
- [Installation](#installation)
- [Démarrage](#démarrage)
- [Scripts disponibles](#scripts-disponibles)
- [Structure du projet](#structure-du-projet)
- [Documentation et ressources](#documentation-et-ressources)

## 🎯 À propos

**Products App** est une application de gestion de produits complète qui permet aux utilisateurs de :

- ✅ **Consulter** une liste de tous les produits disponibles
- ✅ **Créer** de nouveaux produits via un formulaire intuitif
- ✅ **Modifier** les détails des produits existants
- ✅ **Supprimer** les produits avec confirmation
- ✅ **Interagir** avec une API backend via Axios

L'application utilise un design moderne et responsive avec **Tailwind CSS** pour une expérience utilisateur optimale sur tous les appareils.

## 🚀 Technologies utilisées

### Frontend
| Technologie | Version | Description |
|---|---|---|
| **React** | 19.2.0 | Bibliothèque UI avec hooks modernes |
| **TypeScript** | ~5.9.3 | Langage typé pour plus de sécurité |
| **Vite** | 7.3.1 | Build tool ultra-rapide |
| **React Router** | 7.13.0 | Routage côté client |
| **Tailwind CSS** | 4.2.0 | Framework CSS utility-first |
| **Axios** | 1.13.5 | Client HTTP pour les requêtes API |
| **TanStack Query** | 5.90.21 | Gestion du cache et des requêtes asynchrones |
| **React Icons** | 5.5.0 | Icônes SVG réutilisables |

### Outils de développement
| Outil | Version | Description |
|---|---|---|
| **ESLint** | 9.39.1 | Linter JavaScript/TypeScript |
| **PostCSS** | 8.5.6 | Outil de transformation CSS |
| **Autoprefixer** | 10.4.24 | Ajoute les préfixes CSS automatiquement |

## 📦 Versions requises

- **Node.js** : ≥ 18.x (recommandé 20.x ou supérieur)
- **npm** : ≥ 9.x ou **yarn** / **pnpm**
- **Système d'exploitation** : Windows, macOS, Linux

## 📥 Installation

### 1. Cloner le repository

```bash
git clone <repository-url>
cd products-app
```

### 2. Installer les dépendances

Avec npm :
```bash
npm install
```

Ou avec yarn :
```bash
yarn install
```

Ou avec pnpm :
```bash
pnpm install
```

### 3. Configurer les variables d'environnement (optionnel)

Créez un fichier `.env.local` à la racine du projet si vous avez besoin de configurer l'URL de l'API :

```env
VITE_API_URL=http://localhost:3000/api
```

## 🏃 Démarrage

### Mode développement

Démarrez le serveur de développement avec rechargement automatique :

```bash
npm run dev
```

L'application sera accessible à `http://localhost:5173`

### Mode production

1. **Construire l'application** :

```bash
npm run build
```

2. **Prévisualiser la build** :

```bash
npm run preview
```

## 📝 Scripts disponibles

| Commande | Description |
|---|---|
| `npm run dev` | Démarre le serveur de développement Vite |
| `npm run build` | Compile TypeScript et crée la build optimisée |
| `npm run lint` | Exécute ESLint pour vérifier la qualité du code |
| `npm run preview` | Prévisualise la version production localement |

## 🗂️ Structure du projet

```
products-app/
├── src/
│   ├── api/
│   │   ├── models/              # DTOs (Data Transfer Objects)
│   │   │   ├── CreateProductDTO.ts
│   │   │   ├── ProductDTO.ts
│   │   │   └── UpdateProductDTO.ts
│   │   └── services/
│   │       └── ProductServices.ts    # Appels API
│   ├── components/              # Composants React réutilisables
│   │   ├── AddProductForm.tsx
│   │   ├── DeleteConfirmationModal.tsx
│   │   └── UpdateProductForm.tsx
│   ├── hooks/
│   │   └── useProducts.ts       # Hook personnalisé pour la gestion des produits
│   ├── lib/
│   │   └── axios.ts             # Configuration Axios
│   ├── pages/
│   │   └── Products.tsx         # Page principale
│   ├── App.tsx                  # Composant racine
│   ├── main.tsx                 # Point d'entrée
│   ├── routes.ts                # Configuration des routes
│   └── index.css                # Styles globaux
├── public/                      # Fichiers statiques
├── package.json                 # Dépendances du projet
├── tsconfig.json                # Configuration TypeScript
├── vite.config.ts               # Configuration Vite
├── tailwind.config.js           # Configuration Tailwind CSS
├── postcss.config.js            # Configuration PostCSS
├── eslint.config.js             # Configuration ESLint
├── Dockerfile                   # Configuration Docker
├── docker-compose.yml           # Orchestration Docker
└── README.md                    # Ce fichier
```

## 📚 Documentation et ressources

### Documentation officielle

- **[React Documentation](https://react.dev)** - Guide complet de React 19
- **[TypeScript Handbook](https://www.typescriptlang.org/docs/)** - Documentation TypeScript
- **[Vite Guide](https://vitejs.dev)** - Documentation Vite
- **[React Router v7](https://reactrouter.com)** - Documentation du routeur
- **[Tailwind CSS Docs](https://tailwindcss.com/docs)** - Framework CSS
- **[Axios Documentation](https://axios-http.com)** - Client HTTP
- **[TanStack Query](https://tanstack.com/query/latest)** - Gestion des requêtes asynchrones

### Ressources utiles

- **[MDN Web Docs](https://developer.mozilla.org)** - Référence web complète
- **[React Hooks Guide](https://react.dev/reference/react)** - Tous les hooks React
- **[ESLint Rules](https://eslint.org/docs/latest/rules/)** - Règles ESLint personnalisables

## 🐳 Docker

Le projet inclut la configuration Docker pour déployer l'application dans un conteneur :

### Build de l'image Docker

```bash
docker build -t products-app .
```

### Exécuter avec Docker Compose

```bash
docker-compose up
```

## 🔧 Dépannage

### Le serveur ne démarre pas

```bash
# Nettoyer les dépendances et reconstruire
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Erreurs TypeScript

```bash
# Recompiler TypeScript
npm run build
```

### Port 5173 déjà utilisé

Modifiez le port dans `vite.config.ts` :

```typescript
server: {
  port: 5174  // ou un autre port disponible
}
```

## 📄 Licence

Ce projet est une application sandbox pour fins éducatives et de développement.

---

**Créé avec ❤️ | Mise à jour : Février 2026**
