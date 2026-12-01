export function plantsCard(element) {
    return `<div class="w-full rounded-xl overflow-hidden">
    <img src="${element.image}" class="w-full h-48 object-cover">
    <div class="bg-[#F5F5F5]">
    <h2 class="text-2xl font-bold">${element.name}</h2>
    <p>apah</p>
    </div>
    </div>
   `
}