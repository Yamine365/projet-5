# my-project

---

# RIF-Stages – Gestion des Flux Stagiaires

## 🎯 Présentation

**RIF-Stages** est une application web qui digitalise le cycle de vie des stagiaires au sein du groupe RIF.
Elle permet aux candidats de soumettre leurs candidatures, et aux administrateurs (RH) de gérer ces candidatures, suivre l'onboarding et effectuer des évaluations.

L'application distingue **deux types d'utilisateurs** :

* **USER** : peut créer un compte, se connecter et soumettre une candidature.
* **ADMIN** : accès au panel RH, consultation des candidatures, gestion des utilisateurs, suivi et évaluation des stagiaires.

---

## ⚡ Fonctionnalités

### Pour les candidats (USER)

* Créer un compte et se connecter.
* Soumettre une candidature avec ses informations personnelles et documents.
* Recevoir une confirmation après soumission.

### Pour l’administrateur (ADMIN)

* Consulter toutes les candidatures reçues.
* Ajouter des notes et commentaires aux candidatures.
* Gérer les utilisateurs (ajouter, supprimer ou modifier les rôles).
* Envoyer des notifications ou des alertes aux candidats.
* Accéder aux panels RH et Onboarding.

---

## 🛠 Technologies utilisées

* **Frontend** : React, TypeScript, Tailwind CSS, Lucide Icons
* **Backend** : Node.js, Express
* **Base de données** : PostgreSQL
* **Authentification** : JWT (JSON Web Token) et bcrypt pour le hash des mots de passe
* **Communication** : Fetch API pour les requêtes HTTP
* **Environnement** : Node.js v22+, PostgreSQL 18+, npm

---

## 🏗 Structure du projet

```
my-project/
├─ backend/
│  ├─ server.js          # Serveur Node.js avec Express
│  ├─ package.json
│  ├─ .env               # Variables d'environnement (JWT_SECRET, PORT)
├─ frontend/
│  ├─ src/
│  │  ├─ App.tsx         # Composant principal avec routage selon rôle
│  │  ├─ views/
│  │  │  ├─ Login.tsx
│  │  │  ├─ Dashboard.tsx
│  │  │  ├─ RHPanel.tsx
│  │  │  ├─ TutorPanel.tsx
│  │  │  ├─ ApplicationForm.tsx
│  │  │  └─ EvaluationView.tsx
│  │  ├─ components/    # Composants UI réutilisables
│  │  └─ types.ts        # Types TypeScript pour l'application
├─ README.md
```

---

## ⚙️ Installation

### 1. Cloner le projet

```bash
git clone https://github.com/ton-utilisateur/rif-stages.git
cd rif-stages
```

### 2. Backend

```bash
cd backend
npm install
# Créer un fichier .env avec :
# PORT=5000
# JWT_SECRET=votre_clef_secret
node server.js
```

### 3. Frontend

```bash
cd ../frontend
npm install
npm start
```

---

## 🗄 Base de données PostgreSQL

* Base : `rif_stages`
* Table `users` :

| id | email                                             | password (hash) | role  | created_at       |
| -- | ------------------------------------------------- | --------------- | ----- | ---------------- |
| 1  | [tt@gmail.com](mailto:tt@gmail.com)               | $2b$...         | USER  | 2026-02-02 21:45 |
| 2  | [xy@gmail.com](mailto:xy@gmail.com)               | $2b$...         | USER  | 2026-02-02 21:50 |
| 3  | [admin@grouperif.com](mailto:admin@grouperif.com) | $2b$...         | ADMIN | 2026-02-02 21:54 |

> Le compte admin est fixe :
> Email : `admin@grouperif.com`
> Mot de passe : `Admin123`

---

## 🔐 Authentification

* Les mots de passe sont **hashés avec bcrypt**.
* Les sessions sont gérées via **JWT**.
* Les utilisateurs avec un email contenant `"admin"` ou finissant par `"@grouperif.com"` ne peuvent pas s’inscrire via l’interface utilisateur.

---

## 🚀 Utilisation

1. Ouvrir la page Login :

   * `USER` : soumettre candidature → redirection vers **Dashboard**.
   * `ADMIN` : se connecter → accès au panel **RH** et **Dashboard**.
2. Créer des notifications, ajouter des commentaires ou évaluer les candidats depuis les panels administratifs.
3. Déconnexion via le bouton **Log Out** dans la sidebar.

---

## 📝 Notes importantes

* Utiliser **PostgreSQL 18+** et Node.js v22+ pour compatibilité.
* Toujours vérifier le `.env` pour JWT_SECRET et PORT.
* Les données de test (mock) sont incluses dans le frontend pour simulation.

---
**le plus important ici** **pour l'authentification**
**etape 1**
**equipe 1**
**authentification**


Lorsque je me connecte en tant qu’admin, j’ai utilisé les informations suivantes :

Email : admin@grouperif.com

Mot de passe : Admin123

Lorsque je me connecte en tant qu’utilisateur (user), j’ai d’abord créé un compte via le formulaire d’inscription (register) avec mon adresse email et mon mot de passe. Par exemple :

Email : ali@gmail.com

Mot de passe : 123456789

Après la connexion, j’ai pu accéder aux interfaces correspondantes à chaque rôle :

Admin → Interface RH / tableau de bord administrateur

User → Dashboard pour stagiaires, où je peux voir et gérer mes candidatures