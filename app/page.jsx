'use client'
import { useEffect, useState } from "react"
 import Link from 'next/link';

const Main = () => {
    const [pokemons, setPokemons] = useState([]) 
    const api = "https://pokeapi.co/api/v2/pokemon?limit=649" // after the / the pokemon name must be supplied, or the pokemon number
    
    //fetch data
    const fetchData = async() => {
        const res = await fetch(api)
        const data = await res.json()
        const poke = data.results

        const shuffle = poke.sort(() => 0.5 - Math.random())
        const random3 = shuffle.slice(0,3)
        fetchPokemons(random3)
        // console.log(random3)
        
    }
    
    const fetchPokemons = async(api) => {
        // console.log(api)
        const fetched = []

        for(let x = 0; x<api.length;x++){
            const pokeUrl = api[x].url

            const res = await fetch(pokeUrl)
            const data = await res.json()
            // const poke = data 
            // console.log(data)
            fetched.push(data)
        }
        setPokemons(fetched)
    }

    useEffect(() => {
        fetchData()

    },[])


    return ( <>
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4">
        {/* Generations */}
        
        {/* Pokémon grid */}
        <div className="flex flex-wrap justify-center gap-6 mb-6">
            {pokemons.map((pokemon) => (
            <div
                key={pokemon.id}
                className="bg-gray-800 shadow-2xl rounded-xl overflow-hidden w-48 hover:scale-105 transform transition duration-300"
            >
                <img
                className="w-full h-48 object-contain bg-gray-700"
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                />
                <div className="p-4 text-center">
                <Link
                    href={`/${pokemon.id}`}
                    className="text-lg font-semibold text-white capitalize hover:text-yellow-400 transition"
                >
                    {pokemon.name}
                </Link>
                </div>
            </div>
            ))}
        </div>

        {/* Shuffle button */}
        <button
            onClick={() => fetchData()}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-6 py-3 rounded-full shadow-lg transition transform hover:-translate-y-1 hover:scale-105 cursor-pointer"
        >
            Shuffle
        </button>
        </div>

    </> );
}
 
export default Main;