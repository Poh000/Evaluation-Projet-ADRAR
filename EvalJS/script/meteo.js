// Le fichier JS pour la partie Météo

//Initialisation div et ajout du style
const info = document.createElement("div");
info.style.height = "300px";
info.style.width = "200px";
info.style.margin = "16px 0px";
info.style.border = "3px solid grey";
info.style.padding = "16px 12px 24px 12px";

document.body.appendChild(info); // Lecture des informations pour 

const meteo = document.querySelector(".cardMeteo");
const bouton = document.querySelector("button");

meteo.insertBefore(info, bouton);

function addInfo(texte) {
    const p = document.createElement('p');
    p.textContent = texte;
    info.appendChild(p);
}

function button() {
    bouton.classList.add("button__cardMeteo");
}

bouton.addEventListener("mousedown", function () {
    bouton.style.backgroundColor = "orange";
});

document.addEventListener("mouseup", function () {
    bouton.style.background = "";
});

bouton.addEventListener("click", async function () {
    info.innerText = "";
    const response = await fetch("https://prevision-meteo.ch/services/json/toulouse");
    const data = await response.json();

    console.log(data);
    const condition = data.current_condition.condition;
    const tempActuelle = data.current_condition.tmp;
    const tempMax = data.fcst_day_0.tmax;
    const tempMin = data.fcst_day_0.tmin;

    addInfo(`Condition actuelle : ${condition}`);
    addInfo(`Température actuelle : ${tempActuelle} °C`);
    addInfo(`Température max : ${tempMax} °C`);
    addInfo(`Température min : ${tempMin} °C`);

    button();
});
