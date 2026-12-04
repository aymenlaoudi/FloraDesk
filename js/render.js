import { fetchData } from "./api.js";
import { plantsCard , openModal , modifyModal } from "./plants.js";
import { checkAdd , checkModify} from "./validators.js";

const data = await fetchData('./data/plants.json')
const saved = localStorage.getItem('plants')
if(saved) data.plants = JSON.parse(saved)

const reference = document.querySelector('#references')
const quantite = document.querySelector('#quantite')
const valeur = document.querySelector('#valeur')
reference.textContent = data.plants.length

quantite.textContent = data.plants.reduce((acc , plant) => (acc + plant.quantity),0)
valeur.textContent = data.plants.reduce((acc , plant) => (acc + (plant.price * plant.quantity)),0)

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


const search = document.querySelector('#search')
function searchPlants() {
    const plants = search.value.toLowerCase().trim()
    filteredPlants = data.plants.filter(plant => plant.name.trim().toLowerCase().startsWith(plants) || plant.scientificName.trim().toLowerCase().startsWith(plants))
    if(filteredPlants.length === 0){
        message.classList.remove('hidden')
        return showMessage()
    }else{
        message.classList.add('hidden')
    }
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
        let sup_card = data.plants.find(p => p.id == s_id)
        console.log(sup_card);
        if(confirm('Voulez-vous supprimer cette plante ?')){
            data.plants = data.plants.filter(p => p.id != s_id)
            localStorage.setItem('plants',JSON.stringify(data.plants))
            filteredPlants = data.plants
            renderCards()
        }
    }
})

const content = document.querySelector('#modal-content')
const modal = document.querySelector('#modal-card')

content.addEventListener('click',(e)=>{
    if (e.target.closest('.cancelBtn'))
        modal.classList.add('hidden')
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
        renderCards()
        modal.classList.add('hidden')
        return
    }
    
    let newID = data.plants.length + 1
    const newPlant = {
        id : `plt-${newID}`,
        name : document.querySelector('.a-name').value,
        scientificName : document.querySelector('.a-scientific').value,
        category : document.querySelector('.a-category').value,
        exposition : document.querySelector('.a-exposition').value,
        quantity : Number(document.querySelector('.a-quantity').value),
        price : Number(document.querySelector('.a-price').value),
        image : document.querySelector('.a-image').value
    }
    data.plants.push(newPlant)
    localStorage.setItem('plants',JSON.stringify(data.plants))
    renderCards()
    modal.classList.add('hidden')
})

const message = document.querySelector('#message')
const div = document.createElement('div')
const p = document.createElement('p')
p.textContent = "Plantes Introuvable"
div.append(p)
function showMessage() {
    message.append(div)
    renderCards()
}