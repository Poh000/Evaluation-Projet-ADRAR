CREATE DATABASE jeucombat CHARSET utf8mb4;
USE jeucombat;

-- ------------------------------------------------------------------------------------------ Création de la BDD ------------------------------------------------------------------------------------------

CREATE TABLE joueurs(
id INT PRIMARY KEY AUTO_INCREMENT,
pseudo VARCHAR(50) NOT NULL UNIQUE,
mdp VARCHAR(100) NOT NULL,
email VARCHAR(100) NOT NULL UNIQUE
)ENGINE=innoDB;

CREATE TABLE types(
id INT PRIMARY KEY AUTO_INCREMENT,
type VARCHAR(50) NOT NULL UNIQUE,
attaque INT NOT NULL,
point_de_vie INT NOT NULL,
defense INT NOT NULL
)ENGINE=innoDB;

CREATE TABLE personnages(
id INT PRIMARY KEY AUTO_INCREMENT,
nom VARCHAR(50),
id_type INT NOT NULL,
id_joueur INT NOT NULL,
FOREIGN KEY (id_type) REFERENCES types(id),
FOREIGN KEY (id_joueur) REFERENCES joueurs(id) ON DELETE CASCADE
)ENGINE=innoDB;

CREATE TABLE items(
id INT PRIMARY KEY AUTO_INCREMENT,
nom VARCHAR(50) NOT NULL UNIQUE,
bonus_point_de_vie INT NOT NULL,
bonus_defense INT NOT NULL,
bonus_attaque INT NOT NULL
)ENGINE=innoDB;

CREATE TABLE personnages_items(
id_personnage INT NOT NULL,
id_item INT NOT NULL,
equipe BOOLEAN NOT NULL,
FOREIGN KEY (id_personnage) REFERENCES personnages(id) ON DELETE CASCADE,
FOREIGN KEY (id_item) REFERENCES items(id) ON DELETE CASCADE,
PRIMARY KEY (id_personnage, id_item)
)ENGINE=innoDB;

CREATE TABLE arenes(
id INT PRIMARY KEY AUTO_INCREMENT,
nom VARCHAR(50) NOT NULL UNIQUE
)ENGINE=innoDB;

CREATE TABLE combats(
id INT PRIMARY KEY AUTO_INCREMENT,
date_combat DATETIME NOT NULL,
id_arene INT NOT NULL,
id_vaincu INT NOT NULL,
id_vainqueur INT NOT NULL,
FOREIGN KEY (id_arene) REFERENCES arenes(id),
FOREIGN KEY (id_vaincu) REFERENCES personnages(id) ON DELETE CASCADE,
FOREIGN KEY (id_vainqueur) REFERENCES personnages(id) ON DELETE CASCADE
)ENGINE=innoDB;

-- ------------------------------------------------------------------------------------------ Insertion de données ------------------------------------------------------------------------------------------

INSERT INTO types(type, point_de_vie,  defense, attaque) VALUES ("Barbare", 125, 5, 15),
("Guerrier", 100, 10, 10),
("Chevalier", 75, 15, 5);

INSERT INTO arenes(nom) VALUES ("Colisée"),
("Muraille"),
("Armurerie");

INSERT INTO items(nom, bonus_point_de_vie, bonus_defense, bonus_attaque) VALUES ("Arme de base", 0, 0, 0),
("Bouclier de la Méduse", 25, 15, 10),
("Marteau de Thor", 25, 5, 20),
("Excalibur", 20, 10, 20),
("Egide", 20, 30, 0),
("Sainte Lance", 10, 10, 30);

INSERT INTO joueurs(pseudo, mdp, email) VALUES ("Dark Schneider","12345","dark.s@gmail.com"),
("Perceval","Kaamelott31","alexast@sfr.fr"),
("Guts","berserker#666","ceska@orange.fr"),
("Broly","cacarot974","guillaume@gmail.com"),
("Suskiki666","NarutoIsTheBest","hinatainlove@sfr.fr");

INSERT INTO personnages(nom, id_joueur,id_type) VALUES ("Power Killer",1,1),
("Mordred",2,3),
("Griffith",3,3),
("Vegeta",4,2),
("Kakashi",5,2),
("Bohort",2,1),
("Lars",1,3);

INSERT INTO combats(date_combat, id_arene, id_vainqueur, id_vaincu) VALUES ("2022-06-23",1,1,2),
("2022-06-23",2,3,2),
("2022-07-01",3,6,5),
("2022-07-13",1,5,7),
("2022-07-15",1,4,1),
("2022-07-17",1,4,1);
 
INSERT INTO personnages_items (id_item, id_personnage, equipe) VALUES (6,1,false),
(6,2,false),
(6,3,false),
(6,4,false),
(6,5,false),
(6,6,true),
(6,7,true),
(1,1,true),
(2,1,false),
(3,2,true),
(4,3,true),
(5,4,true),
(1,5,true),
(3,3,false),
(4,1,false);

-- ------------------------------------------------------------------------------------------ Modification de la BDD ------------------------------------------------------------------------------------------

ALTER TABLE personnages_items ADD COLUMN quantite INT DEFAULT 1;

ALTER TABLE personnages ADD COLUMN date_creation DATETIME;

INSERT INTO personnages_items (id_item, id_personnage, equipe) VALUES (5,2,true);

UPDATE joueurs SET email="lucie.lenlen@metalicanna.jp", mdp="pastoucheaArchess-!-69" WHERE id=1;

CREATE TABLE guildes(
id INT PRIMARY KEY AUTO_INCREMENT,
nom VARCHAR(50) NOT NULL,
date_creation DATE
)ENGINE=innoDB;

ALTER TABLE personnages ADD COLUMN id_guilde INT, ADD CONSTRAINT FOREIGN KEY (id_guilde) REFERENCES guildes(id) ON DELETE CASCADE; -- Minimum de 1 donc on cascade
INSERT INTO guildes (nom, date_creation) VALUES ("Metalicanna", "2025-08-05");
UPDATE personnages SET id_guilde=1 WHERE id=7;
UPDATE personnages SET id_guilde=1 WHERE id=3;

-- ------------------------------------------------------------------------------------------ Consultation des données ------------------------------------------------------------------------------------------

SELECT j.pseudo FROM joueurs j; 

SELECT J.pseudo, j.email FROM joueurs j WHERE id=3;

SELECT J.pseudo, p.nom FROM joueurs j JOIN personnages p ON j.id = p.id_joueur WHERE j.id=1;

SELECT p.nom, t.type FROM personnages p JOIN types t ON p.id_type = t.id ORDER BY p.id_type ASC;

SELECT j.pseudo, p.nom, t.type, t.attaque, t.point_de_vie, t.defense FROM joueurs j 
JOIN personnages p ON j.id = p.id_joueur 
JOIN types t ON p.id_type = t.id;

SELECT j.pseudo, p.nom, i.nom FROM joueurs j 
JOIN personnages p ON j.id = p.id_joueur
JOIN personnages_items pi ON p.id = pi.id_personnage
JOIN items i  ON pi.id_item = i.id;

SELECT j.pseudo, p.nom, i.nom, i.bonus_point_de_vie, i.bonus_defense, i.bonus_attaque FROM joueurs j
JOIN personnages p ON j.id = p.id_joueur
JOIN personnages_items pi ON p.id = pi.id_personnage
JOIN items i  ON pi.id_item = i.id
WHERE pi.equipe = 1 AND p.id = 1;

SELECT c.id_vainqueur, c.id_vaincu, c.date_combat, a.nom FROM combats c
JOIN arenes a ON c.id_arene = a.id
JOIN personnages p ON c.id_vaincu = p.id
WHERE p.id = 1;

-- ------------------------------------------------------------------------------------------ Suppression de données ------------------------------------------------------------------------------------------

DELETE FROM personnages WHERE id_joueur=1 AND id=1;

DELETE FROM joueurs WHERE id = 2;