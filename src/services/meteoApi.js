const API_KEY = import.meta.env.VITE_OW_KEY;
const OW_URL = "https://api.openweathermap.org/data/2.5"

export const meteoAttuale = async (citta) => {
    const response = await fetch(
        `${OW_URL}/weather?q=${encodeURIComponent(citta)}&appid=${API_KEY}&units=metric&lang=it`
    );
    if (!response.ok) {
        throw new Error("Impossibile recuperare il meteo")
    }
    const data = await response.json();
    return data;
}

export const previsioniMeteo = async (citta) => {
    const response = await fetch(
        `${OW_URL}/forecast?q=${encodeURIComponent(citta)}&appid=${API_KEY}&units=metric&lang=it`
    )
    if (!response.ok) {
        throw new Error("Impossibile recuperare le previsioni dei prossimi giorni")
    }
    const data = await response.json()
    return data
}