import { fetchData } from "./api.js";
import { plantsCard , renderModal , openModal , modifyModal } from "./plants.js";

const data = await fetchData('./data/plants.json')

const reference = document.querySelector('#references')
const quantite = document.querySelector('#quantite')
const valeur = document.querySelector('#valeur')
reference.textContent = data.plants.length

const quantity = data.plants.reduce((acc , plant) => (acc + plant.quantity),0)
const value = data.plants.reduce((acc , plant) => (acc + (plant.price * plant.quantity)),0)

quantite.textContent = quantity
valeur.textContent = value + " DH"

const cards = document.querySelector('.cards')

const pageNumbers = document.querySelector('#pageNumbers')

let cardPerPage = 12
let currentPage = 1
let filteredPlants = data.plants
let totalPages = 1

function renderCards() {
    totalPages = Math.ceil(filteredPlants.length / cardPerPage)
    const startIndex = (currentPage - 1) * cardPerPage
    const endIndex = startIndex + cardPerPage
    const pageItems = filteredPlants.slice(startIndex,endIndex)
    cards.innerHTML= ""
    pageItems.forEach(plant => {
        cards.innerHTML += plantsCard(plant)
    })

    let start = currentPage - 1
    if (start < 1) start = 1

    let end = start + 4
    if (end > totalPages) {
        end = totalPages + 1
        start = end - 4
        if (start < 1) start = 1
    }
    pageNumbers.innerHTML = ""
    for (let i = start; i < end ; i++) {
        const active = i === currentPage ? "bg-green-500 hover:bg-green-500 text-white" : "bg-white";
        pageNumbers.innerHTML += `<button class="w-10 h-10 rounded-xl border ${active} hover:bg-green-300 cursor-pointer">${i}</button>`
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


const search = document.querySelector('#search')
function searchPlants() {
    const plants = search.value.toLowerCase().trim()
    filteredPlants = data.plants.filter(plant => plant.name.toLowerCase().startsWith(plants))
    currentPage = 1
    renderCards()
}
search.addEventListener('input',()=>{
    return searchPlants()
})

renderCards()

const filter = document.querySelector('#filter')
function filterPlants() {
    const category = filter.value
    filteredPlants = data.plants.filter(plant => plant.category === category)
    currentPage = 1
    renderCards()
}
filter.addEventListener('change',filterPlants)

const tri = document.querySelector('#tri')
function triPlants() {
    const trie = tri.value
    console.log(trie)
    if(trie === "nom(A-Z)")
        filteredPlants = data.plants.sort((a,b)=> a.name.localeCompare(b.name))
    if(trie === "nom(Z-A)")
        filteredPlants = data.plants.sort((a,b)=> b.name.localeCompare(a.name))
    if(trie === "prix(croissant)")
        filteredPlants = data.plants.sort((a,b) => b.price - a.price)
    if(trie === "prix(décroissant)")
        filteredPlants = data.plants.sort((a,b) => a.price - b.price)
    if(trie === "quantité")
        filteredPlants = data.plants.sort((a,b) => b.quantity - a.quantity)
    currentPage = 1
    renderCards()
}
tri.addEventListener('change',triPlants)


renderModal()


cards.addEventListener('click', (e)=>{
    const modifyCard = e.target.closest('.modify-btn')
    console.log(modifyCard);
    if (modifyCard){
        const m_id = modifyCard.dataset.id
        console.log(m_id)
        let modify_content = data.plants.find(p => p.id == m_id)
        modifyModal(modify_content)
    }
    const supCard = e.target.closest('.delete-btn')
    if (supCard){
        const s_id = supCard.dataset.id
        console.log(s_id);
        let sup_card = data.plants.find(p => p.id == s_id)
        console.log(sup_card);
        if(confirm('Voulez-vous supprimer cette plante ?')){
        }
    }
})