export function checkAdd() {
    const name = document.querySelector('.a-name').value
    const scientificName = document.querySelector('.a-scientific').value
    const category = document.querySelector('.a-category').value
    const exposition = document.querySelector('.a-exposition').value
    const quantity = document.querySelector('.a-quantity').value
    const price = document.querySelector('.a-price').value
    const image = document.querySelector('.a-image').value

    const nameRegex = /^[A-Za-zÀ-ÿ'-]+( [A-Za-zÀ-ÿ'-]+)*$/
    const numberRegex = /^[0-9]+$/
    const priceRegex = /^[0-9]+(\.[0-9]{1,2})?$/
    const urlRegex = /^https?:\/\//

    if (!nameRegex.test(name)) return false
    if (!nameRegex.test(scientificName)) return false
    if (category === "") return false
    if (exposition === "") return false
    if (!numberRegex.test(quantity)) return false
    if (!priceRegex.test(price)) return false
    if (image !== "" && !urlRegex.test(image)) return false

    return true
}

export function checkModify() {
    const name = document.querySelector('.m-name').value
    const scientificName = document.querySelector('.m-scientific').value
    const category = document.querySelector('.m-category').value
    const exposition = document.querySelector('.m-exposition').value
    const quantity = document.querySelector('.m-quantity').value
    const price = document.querySelector('.m-price').value
    const image = document.querySelector('.m-image').value

    const nameRegex = /^[A-Za-zÀ-ÿ'-]+( [A-Za-zÀ-ÿ'-]+)*$/
    const numberRegex = /^[0-9]+$/
    const priceRegex = /^[0-9]+(\.[0-9]{1,2})?$/
    const urlRegex = /^https?:\/\//

    if (!nameRegex.test(name)) return false
    if (!nameRegex.test(scientificName)) return false
    if (category === "") return false
    if (exposition === "") return false
    if (!numberRegex.test(quantity)) return false
    if (!priceRegex.test(price)) return false
    if (image !== "" && !urlRegex.test(image)) return false

    return true
}