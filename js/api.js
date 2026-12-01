// const API_URL = 'https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,wind_speed_10m,rain'


// export async function MeteoData(url) {
//     try {
//         const response = await fetch(url)
//         if(!response.ok){
//             throw new Error("Data introvable");
//         }
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         console.error(error.message);
//     }
// }

// export async function fetchData(url) {
//     return fetch(url)
//     .then(read => read.json())
//     .then(data => {
//         return data
//     })
// }
