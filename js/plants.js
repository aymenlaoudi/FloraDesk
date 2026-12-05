const modal = document.querySelector('#modal-card')
const content = document.querySelector('#modal-content')

export function plantsCard(element) {
    const quantityColor = element.quantity <= 5 ? "text-red-600" : "text-green-600"
    const badgeCritique = element.quantity <= 5 ? `<span class="bg-red-600 text-center text-sm text-white rounded-xl p-1">Stock critique</span>` : ""
    return `<div data-id="${element.id}" class="plant-card w-full rounded-xl overflow-hidden shadow-xl">
    <div class="relative">
    <img src="${element.image}" class="w-full h-48 object-cover">
    <div class="absolute top-0 right-0 m-2">${badgeCritique}</div>
    </div>
    <div class="bg-white flex flex-col gap-4 px-4 py-4">
    <div class="flex justify-between">
    <span class="p-1 bg-green-400 text-center text-sm text-white rounded-xl">${element.category}</span>
    <span class="text-sm font-semibold ${quantityColor}">${element.quantity} unités</span>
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

export function openModal() {
    modal.classList.remove('hidden')
    document.body.classList.add('overflow-hidden')
    content.innerHTML = `
    <div>
    <div class="flex justify-between items-center p-4 border-b">
        <h2 class="font-bold text-lg">Ajouter une nouvelle plante</h2>
    </div>

    <div>
        <div>
            <label class="text-xs font-semibold">Nom de la plante</label>
            <input type="text" placeholder="Nom de la plante" class="a-name w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
        </div>

        <div>
            <label class="text-xs font-semibold">Nom scientifique</label>
            <input type="text" placeholder="Nom scientifique" class="a-scientific w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
        </div>
    </div>
    <div class="grid grid-cols-2 gap-4 max-md:grid-cols-1">
        <div>
            <label class="text-xs font-semibold">Catégorie</label>
            <select class="a-category w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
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
            <select class="a-exposition w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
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
            <input type="number" placeholder="Quantité en stock" class="a-quantity w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
        </div>
        <div>
            <label class="text-xs font-semibold">Prix unitaire (DH)</label>
            <input type="number" placeholder="Prix unitaire (DH)" class="a-price w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
        </div>
        <div>
            <label class="text-xs font-semibold">URL de l'image</label>
            <input type="text" placeholder="https://exemple.com/..." class="a-image w-full border border-gray-300 rounded-xl px-3 py-2 mt-1">
        </div>
        <p class="errorMessage text-red-500 text-sm hidden">Remplis tous les champs obligatoires</p>
    </div>
    <div class="flex justify-end gap-3 p-5">
        <button class="cancelBtn px-4 py-2 rounded-xl border cursor-pointer">Annuler</button>
        <button class="saveBtn px-4 py-2 rounded-xl bg-green-800 text-white cursor-pointer">Enregistrer la plante</button>
    </div>
    `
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
            <input type="text" placeholder="Nom de la plante" class="m-name w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.name}">
        </div>

        <div>
            <label class="text-xs font-semibold">Nom scientifique</label>
            <input type="text" placeholder="Nom scientifique" class="m-scientific w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.scientificName}">
        </div>
    </div>
    <div class="grid grid-cols-2 gap-4">
        <div>
            <label class="text-xs font-semibold">Catégorie</label>
            <select class="m-category w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" >
                <option value="" disabled>Sélectionner...</option>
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
                <option value="" disabled>Sélectionner...</option>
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
            <input type="number" placeholder="Quantité en stock" class="m-quantity w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.quantity}">
        </div>
        <div>
            <label class="text-xs font-semibold">Prix unitaire (DH)</label>
            <input type="number" placeholder="Prix unitaire (DH)" class="m-price w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.price}">
        </div>
        <div>
            <label class="text-xs font-semibold">URL de l'image</label>
            <input type="text" placeholder="https://exemple.com/..." class="m-image w-full border border-gray-300 rounded-xl px-3 py-2 mt-1" 
            value="${element.image}">
        </div>
        <p class="errorMessage text-red-500 text-sm hidden">Remplis tous les champs obligatoires</p>
    </div>
    <div class="flex justify-end gap-3 p-5">
        <button data-id="${element.id}" class="cancelBtn px-4 py-2 rounded-xl border cursor-pointer">Annuler</button>
        <button data-id="${element.id}" class="saveBtn px-4 py-2 rounded-xl bg-green-800 text-white cursor-pointer">Enregistrer la plante</button>
    </div>
    </div>
    `
    const category = document.querySelector('.m-category')
    category.value = element.category
    const exposition = document.querySelector('.m-exposition')
    exposition.value = element.exposition
    modal.classList.remove('hidden')
    document.body.classList.add('overflow-hidden')
}
