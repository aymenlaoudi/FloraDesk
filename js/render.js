import { fetchData } from "./api.js";
import { plantsCard } from "./plants.js";

const data = await fetchData('./data/plants.json')

const reference = document.querySelector('#references')
const quantite = document.querySelector('#quantite')
const valeur = document.querySelector('#valeur')
reference.textContent = data.plants.length
let count = 0
let price = 0
data.plants.forEach(e => {
    count += e.quantity
    price += e.price
});
console.log(count);
quantite.textContent = count
valeur.textContent = price + " DH"

const cards = document.querySelector('.cards')
const img = document.createElement('img')
const span = document.createElement('span')
const h2 = document.createElement('h2')
const p = document.createElement('p')
console.log(data.plants[0].image)
img.setAttribute('src',data.plants[0].image)
cards.append(img)

cards.innerHTML=""
data.plants.map(plant => {
    cards.innerHTML += plantsCard(plant)
})