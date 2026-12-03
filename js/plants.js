export function plantsCard(element) {
    const bg = element.quantity <= 5 ? "text-red-600" : "text-green-600"
    return `<div data-id="${element.id}" class="plant-card w-full rounded-xl overflow-hidden shadow-xl">
    <img src="${element.image}" class="w-full h-48 object-cover">
    <div class="bg-white flex flex-col gap-4 px-4 py-4">
    <div class="flex justify-between">
    <span class="p-1 bg-green-400 text-center text-sm text-white rounded-xl">${element.category}</span>
    <span class="text-sm font-semibold ${bg}">${element.quantity} unités</span>
    </div>
    <div class="flex flex-col">
    <h2 class="text-xl font-bold">${element.name}</h2>
    <p class="text-sm text-gray-400">${element.scientificName}</p>
    </div>
    <div class="flex justify-between items-center">
    <span class="text-l text-gray-600 font-bold">Prix</span>
    <span class="text-xl text-gray-700 font-bold">${element.price} DH</span>
    </div>
    <div class="flex justify-between gap-2">
    <button data-id="${element.id}" class="modify-btn rounded-xl border border-gray-200 bg-gray-50 w-full py-2 cursor-pointer hover:bg-green-600 hover:text-white">Modifier</button>
    <button data-id="${element.id}" class="delete-btn rounded-xl border border-gray-200 bg-gray-50 w-full py-2 cursor-pointer hover:bg-red-600 hover:text-white">Supprimer</button>
    </div>
    </div>
    </div>
   `
}
const modal = document.querySelector('#modal-card')
const content = document.querySelector('#modal-content')

export function openModal() {

    modal.classList.remove('hidden')
    content.innerHTML = `
    <div>
    <div class="flex justify-between items-center p-5 border-b">
        <h2 class="font-bold text-lg">Ajouter une nouvelle plante</h2>
    </div>

    <div>
        <div>
            <label class="text-xs font-semibold">Nom de la plante</label>
            <input id="p_name" type="text" placeholder="Nom de la plante" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1"">
        </div>

        <div>
            <label class="text-xs font-semibold">Nom scientifique</label>
            <input id="p_name" type="text" placeholder="Nom scientifique" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1"">
        </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
        <div>
            <label class="text-xs font-semibold">Catégorie</label>
            <select id="f-cat" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
                <option value="">Sélectionner...</option>
                <option value="Aromatique">Aromatique</option>
                <option value="Plante d'intérieur">Plante d'intérieur</option>
                <option value="Arbre fruitier">Arbre fruitier</option>
                <option value="Succulente">Succulente</option>
                <option value="Plante ornementale">Plante ornementale</option>
            </select>
        </div>
        <div>
            <label class="text-xs font-semibold">Exposition</label>
            <select class="category w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
                <option value="">Sélectionner...</option>
                <option value="Mi-ombre">Mi-ombre</option>
                <option value="Plein soleil">Plein soleil</option>
                <option value="Lumière indirecte">Lumière indirecte</option>
                <option value="Ombre">Ombre</option>
            </select>
        </div>
    </div>
    <div>
        <div>
            <label class="text-xs font-semibold">Quantité en stock</label>
            <input id="p_name" type="text" placeholder="Quantité en stock" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1"">
        </div>
        <div>
            <label class="text-xs font-semibold">Prix unitaire (DH)</label>
            <input id="p_name" type="text" placeholder="Prix unitaire (DH)" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1"">
        </div>
        <div>
            <label class="text-xs font-semibold">URL de l'image</label>
            <input id="p_name" type="text" placeholder="https://..." class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1"">
        </div>
        <p id="p-error" class="text-red-500 text-sm hidden">Remplis tous les champs obligatoires</p>
    </div>
    <div class="flex justify-end gap-3 p-5">
        <button id="cancelBtn" class="px-4 py-2 rounded-xl border cursor-pointer">Annuler</button>
        <button id="saveBtn" class="px-4 py-2 rounded-xl bg-green-800 text-white cursor-pointer">Enregistrer la plante</button>
    </div>
    `
        const cancel = document.querySelector('#cancelBtn')
        cancel.addEventListener('click',() => {
            modal.classList.add('hidden')
        })
}

export function renderModal() {
    const ajout = document.querySelector('#ajout')
    ajout.addEventListener('click',openModal)
}
export function modifyModal(element) {
    content.innerHTML = `
    <div>
    <div class="flex justify-between items-center p-5 border-b">
        <h2 class="font-bold text-lg">Modifier une plante</h2>
    </div>

    <div>
        <div>
            <label class="text-xs font-semibold">Nom de la plante</label>
            <input id="p_name" type="text" placeholder="Nom de la plante" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.name}">
        </div>

        <div>
            <label class="text-xs font-semibold">Nom scientifique</label>
            <input id="p_name" type="text" placeholder="Nom scientifique" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.scientificName}">
        </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
        <div>
            <label class="text-xs font-semibold">Catégorie</label>
            <select class="m-category w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" >
                <option value="">Sélectionner...</option>
                <option value="Aromatique">Aromatique</option>
                <option value="Plante d'intérieur">Plante d'intérieur</option>
                <option value="Arbre fruitier">Arbre fruitier</option>
                <option value="Succulente">Succulente</option>
                <option value="Plante ornementale">Plante ornementale</option>
            </select>
        </div>
        <div>
            <label class="text-xs font-semibold">Exposition</label>
            <select class="m-exposition w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
                <option value="">Sélectionner...</option>
                <option value="Mi-ombre">Mi-ombre</option>
                <option value="Plein soleil">Plein soleil</option>
                <option value="Lumière indirecte">Lumière indirecte</option>
                <option value="Ombre">Ombre</option>
            </select>
        </div>
    </div>
    <div>
        <div>
            <label class="text-xs font-semibold">Quantité en stock</label>
            <input id="p_name" type="text" placeholder="Quantité en stock" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.quantity}">
        </div>
        <div>
            <label class="text-xs font-semibold">Prix unitaire (DH)</label>
            <input id="p_name" type="text" placeholder="Prix unitaire (DH)" class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.price}">
        </div>
        <div>
            <label class="text-xs font-semibold">URL de l'image</label>
            <input id="p_name" type="text" placeholder="https://..." class="w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.image}">
        </div>
        <p id="p-error" class="text-red-500 text-sm hidden">Remplis tous les champs obligatoires</p>
    </div>
    <div class="flex justify-end gap-3 p-5">
        <button id="cancelBtn" class="px-4 py-2 rounded-xl border cursor-pointer">Annuler</button>
        <button id="saveBtn" class="px-4 py-2 rounded-xl bg-green-800 text-white cursor-pointer">Enregistrer la plante</button>
    </div>
    `

    modal.classList.remove('hidden')
    const cancel = document.querySelector('#cancelBtn')
    cancel.addEventListener('click',()=>{
        modal.classList.add('hidden')
    })
    const category = document.querySelector('.m-category')
    category.value = element.category
    const exposition = document.querySelector('.m-exposition')
    exposition.value = element.exposition
}