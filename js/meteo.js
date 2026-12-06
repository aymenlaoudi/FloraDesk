import { MeteoData } from "./api.js";

const data = await MeteoData('https://api.open-meteo.com/v1/forecast?latitude=34.0132,32.2463,35.1681,32.2994,33.5883,30.4202,31.6342,33.8935&longitude=-6.8326,-8.5294,-2.9335,-9.2372,-7.6114,-9.5982,-7.9999,-5.5473&current=temperature_2m,wind_speed_10m,rain,precipitation')


const filterCity = document.querySelector('#ville')
const currentCity = document.querySelector('#currentCity')
const temp = document.querySelector('#temp')
const vent = document.querySelector('#vent')
const precipitation = document.querySelector('#precipitations')

export function ManageMeteo() {
    filterCity.addEventListener('change',()=>{
        const select = filterCity.selectedIndex
        console.log(data[select - 1])
        currentCity.textContent = filterCity.value
        let temperature = data[select - 1].current.temperature_2m
        let vent_speed = data[select - 1].current.wind_speed_10m
        let rain = data[select - 1].current.rain
        let temperature_unit = data[select - 1].current_units.temperature_2m
        let vent_unit = data[select - 1].current_units.wind_speed_10m
        let rain_unit = data[select - 1].current_units.rain
        temp.textContent = temperature + temperature_unit
        vent.textContent = vent_speed + vent_unit
        precipitation.textContent = rain + rain_unit


        let conseil = ""
        if (rain > 0) {
            conseil = "Risque de pluie : réduire l'arrosage extérieur"
        } else if (temperature > 35) {
            conseil = "Forte chaleur : surveiller l'hydratation"
        } else {
            conseil = "Conditions idéales : arrosage normal"
        }

        const conseilMessage = document.querySelector('#conseil')
        const weatherMessage = document.querySelector('#weatherMessage')
        weatherMessage.classList.remove('hidden')
        conseilMessage.textContent = conseil
    })
}
