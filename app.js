require('dotenv').config();
const express = require('express');
const fs = require('fs').promises; // Utilisation de la version moderne de 'fs'
const morgan = require('morgan');
const path = require('path');

const serveur = express();
const portEcoute = process.env.PORT || 4000;
const cheminBaseDonnees = path.join(__dirname, 'membres.json');

// --- MIDDLEWARES ---
serveur.use(morgan('tiny')); // Différent de 'dev'
serveur.use(express.json());
serveur.use(express.static('public'));

// --- ROUTES DE L'API ---

// 1. Récupérer la liste des membres
serveur.get('/api/membres', async (requete, reponse) => {
    try {
        const donneesBrutes = await fs.readFile(cheminBaseDonnees, 'utf-8');
        const listeMembres = JSON.parse(donneesBrutes);
        reponse.status(200).json(listeMembres);
    } catch (erreur) {
        console.error(erreur);
        reponse.status(500).json({ erreur: "Impossible de lire la base de données." });
    }
});

// 2. Ajouter un nouveau membre
serveur.post('/api/membres', async (requete, reponse) => {
    try {
        const nouveauProfil = requete.body;
        
        // Lecture du fichier existant
        const donneesBrutes = await fs.readFile(cheminBaseDonnees, 'utf-8');
        const listeMembres = JSON.parse(donneesBrutes);
        
        // Création d'un ID unique (prend le max actuel + 1)
        const maxId = listeMembres.length > 0 ? Math.max(...listeMembres.map(m => m.identifiant)) : 100;
        const profilComplet = { identifiant: maxId + 1, ...nouveauProfil };
        
        // Ajout et sauvegarde
        listeMembres.push(profilComplet);
        await fs.writeFile(cheminBaseDonnees, JSON.stringify(listeMembres, null, 4)); // Formatage différent
        
        reponse.status(201).json({ message: "Succès", data: profilComplet });
    } catch (erreur) {
        console.error(erreur);
        reponse.status(500).json({ erreur: "Erreur lors de l'écriture des données." });
    }
});

// --- LANCEMENT ---
serveur.listen(portEcoute, () => {
    console.log(`🟢 Serveur démarré avec succès sur le port ${portEcoute}`);
});