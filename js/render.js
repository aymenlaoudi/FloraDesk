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

const pageNumbers = document.querySelector('#pageNumbers')

let cardPerPage = 12
let currentPage = 1
const totalPages = Math.ceil(data.plants.length / cardPerPage)

function renderCards() {
    const startIndex = (currentPage - 1) * cardPerPage
    const endIndex = startIndex + cardPerPage
    const pageItems = data.plants.slice(startIndex,endIndex)
    cards.innerHTML= ""
    pageItems.forEach(plant => {
        cards.innerHTML += plantsCard(plant)
    })

    let start = currentPage - 1
    if (start < 1) start = 1

    let end = start + 2
    if (end > totalPages) {
        end = totalPages
        start = end - 2
        if (start < 1) start = 1
    }
    pageNumbers.innerHTML = ""
    for (let i = start; i < end ; i++) {
        const active = i === currentPage ? "bg-green-500 text-white" : "bg-white";
        pageNumbers.innerHTML += `<button class="w-10 h-10 rounded-xl border ${active}">${i}</button>`
    }
}

const btns = document.querySelector('#pagination')

btns.addEventListener('click',(e) => {
   const btn = e.target.closest('button')
   if(!btn) return

   if(btn.id === 'nextBtn'){
    if(currentPage < totalPages) currentPage++
   } else if (btn.id === 'prevBtn'){
    if(currentPage > 1) currentPage--
   } else {
        currentPage = Number(btn.textContent)
   }
   renderCards()
})

renderCards()