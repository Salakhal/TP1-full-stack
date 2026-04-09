# 👥 Gestionnaire de Membres - Backend Node.js

Un projet backend simple et moderne construit avec **Node.js** et **Express**. Ce projet permet de gérer une liste de membres (ajout et affichage) en utilisant une architecture de fichiers locale (`fs.promises`) et une API RESTful.

## 🚀 Fonctionnalités

* **API RESTful :** Création et récupération des données via les méthodes HTTP `GET` et `POST`.
* **Stockage asynchrone :** Utilisation de `fs.promises` pour une manipulation non-bloquante du fichier de base de données JSON.
* **Variables d'environnement :** Sécurisation de la configuration avec `dotenv`.
* **Journalisation :** Suivi des requêtes HTTP en temps réel avec `morgan`.
* **Interface Web :** Un tableau de bord frontend natif (HTML/CSS/Vanilla JS) pour interagir avec l'API.

## 🛠️ Technologies Utilisées

* **Backend :** Node.js, Express.js
* **Middlewares :** Morgan, Dotenv
* **Frontend :** HTML5, CSS3, JavaScript
* **Base de données :** Fichier plat JSON (`membres.json`)


## 📂 Structure du Projet

Voici l'arborescence des fichiers de cette application :

```text
mon-projet-node/
├── node_modules/        # Dossier contenant toutes les dépendances du projet
├── public/              # Dossier des fichiers statiques accessibles publiquement
│   └── index.html       # L'interface utilisateur (Frontend)
├── .env                 # Fichier caché contenant les variables d'environnement
├── app.js               # Le fichier principal du serveur web utilisant Express.js
├── data.txt             # Fichier texte utilisé pour tester le module 'fs'
├── package-lock.json    # Verrouillage des versions exactes des dépendances
├── package.json         # Métadonnées du projet et liste des packages installés (npm)
├── server.js            # Le premier script de test avec le module HTTP natif
└── users.json           # Base de données locale au format JSON

```

## 🎥 Démo du Projet



https://github.com/user-attachments/assets/a33b78e8-1b60-4198-bb7c-7942e75d9a7c



---

## 👤 Auteur

* **École Normale Supérieure de Marrakech**
  
* **Réalisé par :** SALMA LAKHAL
  
* **Filière  :** CLE_INFO_S5

  
* **Encadré par :** Pr. Mohamed LACHGAR

* **Cours :** `Développement web full-stack avec JavaScript`
