const BASE_URL = "https://localhost:7143/Usuario/"

export const fetchConfig = async (endpoint, data) => {
    const response = await fetch(BASE_URL + endpoint,{
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })

    if(!response.ok){
        const errorDetail = await response.json();
        console.log("Detalles del error 400:", errorDetail); 
        throw new Error("Error en los datos enviados");
    }

    return response.json()
}