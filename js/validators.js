export function checkAdd() {
    const name = document.querySelector('.a-name').value
    const category = document.querySelector('.a-category').value
    const exposition = document.querySelector('.a-exposition').value
    const quantity = document.querySelector('.a-quantity').value
    const price = document.querySelector('.a-price').value
    const image = document.querySelector('.a-image').value

    const nameRegex = /^[A-Za-z ]+$/
    const numberRegex = /^[0-9]+$/
    const urlRegex = /^https?:\/\//

    if (!nameRegex.test(name)) return false
    if (category === "") return false
    if (exposition === "") return false
    if (!numberRegex.test(quantity)) return false
    if (!numberRegex.test(price)) return false
    if (image !== "" && !urlRegex.test(image)) return false

    return true
}
