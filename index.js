// create some JS that will allow me to fetch data from an API to use later on my site

async function getAPIData() {
    // handle making an HTTP request to an API
    let API_URL = "https://pokeapi.co/api/v2/pokemon/pikachu"

    // use fetch to get the data from the API and save it as a variable
    // If we're making a GET request we can simply use fetch with our API_URL
    let response = await fetch(API_URL)

    let data = await response.json()

    console.log(data)

    return data
}

// create a JS function to show our data in our HTML elements

async function showPokemonData() {

    // use jS to find element and add data from pokemon api

    let pokemonDiv = document.getElementById("pokemon-example")

    let pokemon = await getAPIData()

    pokemonDiv.innerHTML = `
        <h1>${pokemon.name}</h1>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
    `
}

showPokemonData()