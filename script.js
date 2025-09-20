const obtenervalorinput = () => {
    let inputTexto = document.getElementById("input_personaje");
    let valor = inputTexto.value
    peticion(valor)
    
}

const peticion = (personaje) => {
    const baseurl = "https://rickandmortyapi.com/api";
    const enpoint = `/character/${personaje}`;
    const url = `${baseurl}${enpoint}`;

    axios.get(url)
    .then(res => impirmirdato(res.data))
    .catch(err => console.log(err))
    
}

const impirmirdato = (personaje) => {
    let respuesta = document.getElementById("mostrar")
    respuesta.innerHTML=`
        <div class="carta">
            <img src="${personaje.image}" alt="${personaje.name}" class="card-img">
            <div class="carta2">
                <h2 class="titulo">${personaje.name}</h2>
                <p><strong>Status:</strong> ${personaje.status}</p>
                <p><strong>Especie:</strong> ${personaje.species}</p>
                <p><strong>Género:</strong> ${personaje.gender}</p>
                <p><strong>Origen:</strong> ${personaje.origin.name}</p>
                <p><strong>Ubicación:</strong> ${personaje.location.name}</p>
            </div>
        </div>
    `;
};
        
    


