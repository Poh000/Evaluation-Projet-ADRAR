const usersHuman = [{
    type: "humain",
    name: "John Doe",
    email: "j.smith@gmail.com",
    age: 25,
    avatar: './img/john.png',
    icon: './img/john_icon.png',
    latitude: 43.604429,
    longitude: 1.443812
},
{
    type: "humain",
    name: "Jane Smith",
    email: "ja.doe@sfr.fr",
    age: 5,
    avatar: './img/jane.png',
    icon: './img/jane_icon.png',
    latitude: 43.60792,
    longitude: 1.44133
},
{
    type: "humain",
    name: "Le Vénérable",
    email: "levy@gmail.com",
    age: 500,
    avatar: './img/venerable.png',
    icon: './img/venerable_icon.png',
    latitude: 43.60053,
    longitude: 1.44590
}
];

const usersPet = [{
    type: "animal de compagnie",
    espece: "chien",
    name: "Rox",
    age: 7,
    propriétaire: "John Doe",
    avatar: './img/chien.png',
    icon: './img/chien_icon.png',
    latitude: 43.60377,
    longitude: 1.43583
},
{
    type: "animal de compagnie",
    espece: "renard",
    name: "Roukie",
    age: 300,
    propriétaire: "Le Vénérable",
    avatar: './img/renard.jpg',
    icon: './img/renard_icon.png',
    latitude: 43.59602,
    longitude: 1.43692
}
];

const usersXeno = [{
    type: "Xeno",
    espece: "Krogan",
    name: "Wrex",
    menace: "Rouge",
    age: 45,
    avatar: './img/wrex.png',
    icon: './img/wrex_icon.png',
    latitude: 43.59555,
    longitude: 1.45257
},
{
    type: "Xeno",
    espece: "Turien",
    name: "Garrus",
    menace: "Vert",
    age: 35,
    avatar: './img/garrus.png',
    icon: './img/garrus_icon.png',
    latitude: 43.61108,
    longitude: 1.45539
},
{
    type: "Xeno",
    espece: "Asari",
    name: "Liara",
    menace: "ULTRA Rouge",
    age: 25,
    avatar: './img/liara.png',
    icon: './img/liara_icon.png',
    latitude: 43.61183,
    longitude: 1.43222
}
];

// ------------------------------------------Affichage des membres ------------------------------------------//

// Initialisation du tableau TabData

const tabData = [];

// Boucle pour mettre les tableaux dans tabData

const utilisateurs = [usersHuman, usersPet, usersXeno];
for (let i = 0; i < utilisateurs.length; i++) {
    tabData.push(utilisateurs[i]);
}
console.log(tabData);

// Création de la fonction cardHuman qui regroupe les informations pour les profils humains

function cardHuman(object) {
    const article = document.createElement('article');
    const h2 = document.createElement('h2');
    h2.textContent = object.name;
    const img = document.createElement('img');
    img.src = object.avatar;
    img.alt = "Portrait de :" + object.name;
    const p = document.createElement('p');
    p.textContent = object.age + " ans - " + object.email;
    article.appendChild(h2);
    article.appendChild(img);
    article.appendChild(p);
    article.classList.add("card");
    return article;
}

// Création de la fonction cardPet qui regroupe les informations pour les profils animaux

function cardPet(object) {
    const article = document.createElement('article');
    const h2 = document.createElement('h2');
    h2.textContent = object.name;
    const img = document.createElement('img');
    img.src = object.avatar;
    img.alt = "Portrait de :" + object.name;
    const p = document.createElement('p');
    p.textContent = object.age + " ans - " + object.espece + " - Propriétaire : " + object.propriétaire;
    article.appendChild(h2);
    article.appendChild(img);
    article.appendChild(p);
    article.classList.add("card");
    return article;
}

// Création de la fonction cardXeno qui regroupe les informations pour les profils Xeno

function cardXeno(object) {
    const article = document.createElement('article');
    const h2 = document.createElement('h2');
    h2.textContent = object.name;
    const img = document.createElement('img');
    img.src = object.avatar;
    img.alt = "Portrait de :" + object.name;
    const p = document.createElement('p');
    p.textContent = object.age + " ans - " + object.espece + " - Menace : " + object.menace;
    article.appendChild(h2);
    article.appendChild(img);
    article.appendChild(p);
    article.classList.add("card");
    return article;
}

// Création de la fonction profil qui génère une liste de cartes HTML selon le type de profil

function profil(tableau) {
    const cardList = [];

    for (let i = 0; i < tableau.length; i++) {
        const obj = tableau[i];

        if (obj.type === "humain") {
            cardList.push(cardHuman(obj));
        } else if (obj.type === "animal de compagnie") {
            cardList.push(cardPet(obj));
        } else if (obj.type === "Xeno") {
            cardList.push(cardXeno(obj));
        } else {
            console.log("Type de Profil non Existant");
        }
    }

    return cardList;
}

// Création de la fonction profilAll qui parcourt un tableau de tableaux de profils, génère toutes les cartes HTML et les insère dans la section ".profils"

function profilAll(grosTableau) {
    const profils = document.querySelector(".profils");
    const cardTab = [];

    for (let i = 0; i < grosTableau.length; i++) {
        const cards = profil(grosTableau[i]);
        cardTab.push(...cards);
    }

    for (let i = 0; i < cardTab.length; i++) {
        profils.appendChild(cardTab[i]);
    }
}

// Appelle de la fonction profilAll

profilAll(tabData);


// ------------------------------------------Leaflet ------------------------------------------//

// Initialisation de la carte sur Toulouse avec un zoom 14 et le fond OpenStreetMap

const map = L.map('map').setView([43.604429, 1.443812], 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Création de la fonction markerProfil qui récupère l’icône et la position d’un profil et en créer un marqueur sur la carte.

function markerProfil(object) {
    const icon = L.icon({
        iconUrl: object.icon,
        iconSize: [50, 83],
        iconAnchor: [25, 83]
    });
    const marker = L.marker([object.latitude, object.longitude], { icon: icon });
    marker.addTo(map);
    return marker;

}

// Affiche pour tous les éléments des tableaux dans tabdata

tabData.forEach(sousTableau => {
    sousTableau.forEach(profil => {
        markerProfil(profil);
    });
});
