import { fetchData } from "./api.js";

fetchData('./data/plants.json')
    .then(data => {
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
    })