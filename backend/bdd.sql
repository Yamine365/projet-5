-- Connexion à PostgreSQL en tant qu'utilisateur 'postgres'
-- Commande à exécuter dans le terminal PowerShell ou psql
-- psql -U postgres

-- =======================================================
-- Création de la base de données "rif_stages"
-- =======================================================
CREATE DATABASE rif_stages;

-- Connexion à la base de données "rif_stages"
\c rif_stages;

-- =======================================================
-- 1. Table des utilisateurs
-- Cette table contient tous les utilisateurs du système : 
-- admins et utilisateurs classiques (stagiaires)
-- =======================================================
CREATE TABLE users (
    id SERIAL PRIMARY KEY,                 -- identifiant unique auto-incrémenté
    email VARCHAR(255) NOT NULL UNIQUE,    -- email de l'utilisateur (unique)
    password VARCHAR(255) NOT NULL,        -- mot de passe hashé
    role VARCHAR(10) NOT NULL DEFAULT 'USER', -- rôle : USER ou ADMIN
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- date de création
);

-- Vérification de la structure de la table users
\d users;

-- Afficher tous les utilisateurs
SELECT * FROM users;

-- =======================================================
-- 2. Insertion d'un utilisateur admin
-- =======================================================
INSERT INTO users (email, password, role)
VALUES (
    'admin@grouperif.com',
    '$2b$10$Ae7gKozfIR8ZDs5Uon.ObeSO2TCfTbJRjXbgqlqiEquSpR2Enp/dq', -- mot de passe hashé
    'ADMIN'
);

-- Vérification de l'utilisateur admin
SELECT * FROM users WHERE role='ADMIN';
