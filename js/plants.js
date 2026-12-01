export function plantsCard(element) {
    const bg = element.quantity <= 5 ? "text-red-600" : "text-green-600"
    return `<div class="w-full rounded-xl overflow-hidden shadow-xl">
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
    <button class="rounded-xl border border-gray-200 bg-gray-50 w-full py-2 cursor-pointer hover:bg-green-600 hover:text-white">Modifier</button>
    <button class="rounded-xl border border-gray-200 bg-gray-50 w-full py-2 cursor-pointer hover:bg-red-600 hover:text-white">Supprimer</button>
    </div>
    </div>
    </div>
   `
}