import { fetchData } from "./api.js";
import { ManageMeteo } from "./meteo.js";
import { plantsCard , openModal , modifyModal } from "./plants.js";
import { checkAdd , checkModify} from "./validators.js";

const data = await fetchData('./data/plants.json')
const saved = localStorage.getItem('plants')
if(saved) data.plants = JSON.parse(saved)

const reference = document.querySelector('#references')
const quantite = document.querySelector('#quantite')
const valeur = document.querySelector('#valeur')

const cards = document.querySelector('.cards')
const pageNumbers = document.querySelector('#pageNumbers')
 
let cardPerPage = 12
let currentPage = 1
let filteredPlants = data.plants
let totalPages = 1

function renderStats() {
    reference.textContent = data.plants.length
    quantite.textContent = data.plants.reduce((acc , plant) => (acc + plant.quantity),0)
    valeur.textContent = data.plants.reduce((acc , plant) => (acc + (plant.price * plant.quantity)),0)
}
renderStats()

function renderCards() {
    totalPages = Math.ceil(filteredPlants.length / cardPerPage)
    if (currentPage > totalPages) currentPage = totalPages
    if (currentPage < 1) currentPage = 1
    const startIndex = (currentPage - 1) * cardPerPage
    const endIndex = startIndex + cardPerPage
    const pageItems = filteredPlants.slice(startIndex,endIndex)
    cards.innerHTML= ""
    pageItems.forEach(plant => {
        cards.innerHTML += plantsCard(plant)
    })

    let start = Math.floor((currentPage - 1) / 5) * 5 + 1
    let end = Math.min(start + 4 , totalPages)

    pageNumbers.innerHTML = ""
    for (let i = start; i <= end ; i++) {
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

function renderModal() {
    const ajout = document.querySelector('#ajout')
    ajout.addEventListener('click',openModal)
}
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
        if(confirm('Voulez-vous supprimer cette plante ?')){
            data.plants = data.plants.filter(p => p.id != s_id)
            localStorage.setItem('plants',JSON.stringify(data.plants))
            renderStats()
            applyFilters()
        }
    }
})

const content = document.querySelector('#modal-content')
const modal = document.querySelector('#modal-card')

content.addEventListener('click',(e)=>{
    if (e.target.closest('.cancelBtn'))
        modal.classList.add('hidden')
        document.body.classList.remove('overflow-hidden')
    const save = e.target.closest('.saveBtn')
    if(!save) return
    const errorMessage = document.querySelector('.errorMessage')
    let isValid
    if(save.dataset.id){
        isValid = checkModify()
    } else {
        isValid = checkAdd()
    }
    if (!isValid) {
        errorMessage.classList.remove('hidden')
        return
    }
    if(save.dataset.id){
        const plant = data.plants.find(p => p.id == save.dataset.id)
        plant.name = document.querySelector('.m-name').value
        plant.scientificName = document.querySelector('.m-scientific').value
        plant.category = document.querySelector('.m-category').value
        plant.exposition = document.querySelector('.m-exposition').value
        plant.quantity =Number( document.querySelector('.m-quantity').value)
        plant.price = Number(document.querySelector('.m-price').value)
        plant.image = document.querySelector('.m-image').value

        localStorage.setItem('plants', JSON.stringify(data.plants))
        renderStats()
        applyFilters()
        modal.classList.add('hidden')
        document.body.classList.remove('overflow-hidden')
        return
    }

    const newPlant = {
        id : `plt-${Date.now()}`,
        name : document.querySelector('.a-name').value,
        scientificName : document.querySelector('.a-scientific').value,
        category : document.querySelector('.a-category').value,
        exposition : document.querySelector('.a-exposition').value,
        quantity : Number(document.querySelector('.a-quantity').value),
        price : Number(document.querySelector('.a-price').value),
        image : document.querySelector('.a-image').value
    }
    data.plants.push(newPlant)
    renderStats()
    localStorage.setItem('plants',JSON.stringify(data.plants))
    applyFilters()
    modal.classList.add('hidden')
    document.body.classList.remove('overflow-hidden')
})

modal.addEventListener('click',(e)=>{
    if(e.target === modal){
        modal.classList.add('hidden')
        document.body.classList.remove('overflow-hidden')
    }
})

const message = document.querySelector('#message')
const div = document.createElement('div')
const p = document.createElement('p')
message.textContent = "Plantes Introuvable"
div.append(p)

const search = document.querySelector('#search')
const filter = document.querySelector('#filter')
const tri = document.querySelector('#tri')

let searchValue = ""
let categoryValue = ""
let triValue = ""

function applyFilters() {
    let result = data.plants.filter(plant => {
        const matchSearch =
            plant.name.trim().toLowerCase().startsWith(searchValue) ||
            plant.scientificName.trim().toLowerCase().startsWith(searchValue)
        const matchCategory = categoryValue === "" || plant.category === categoryValue
        return matchSearch && matchCategory
    })

    if (triValue === "nom(A-Z)") result.sort((a, b) => a.name.localeCompare(b.name))
    if (triValue === "nom(Z-A)") result.sort((a, b) => b.name.localeCompare(a.name))
    if (triValue === "prix(croissant)") result.sort((a, b) => a.price - b.price)
    if (triValue === "prix(décroissant)") result.sort((a, b) => b.price - a.price)
    if (triValue === "quantité") result.sort((a, b) => b.quantity - a.quantity)

    filteredPlants = result
    currentPage = 1

    if (result.length === 0) {
        message.classList.remove('hidden')
    } else {
        message.classList.add('hidden')
    }
    renderCards()
}

search.addEventListener('input', () => {
    searchValue = search.value.toLowerCase().trim()
    applyFilters()
})
filter.addEventListener('change', () => {
    categoryValue = filter.value
    applyFilters()
})
tri.addEventListener('change', () => {
    triValue = tri.value
    applyFilters()
})
renderCards()
ManageMeteo()
