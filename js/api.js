export async function MeteoData(url) {
    try {
        const response = await fetch(url)
        if(!response.ok){
            throw new Error("Data introvable");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error.message);
    }
}

export async function fetchData(url) {
    try {
        const response = await fetch(url)
        if(!response.ok){
            throw new Error("Data introvable");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error.message);
    }
}
