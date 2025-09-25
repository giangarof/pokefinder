"use client"
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";



const PokeId = () => {
    const {id} = useParams()
    const [pokemon, setPokemon] = useState({})
    const [flipped, setFlipped] = useState(false);
    

    const fetchData = async() => {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/`+id)
        const data = await res.json()
        console.log(data)
        setPokemon(data)
    }

    useEffect(() => {
        fetchData()
    },[])
    return ( <>
        <div className="flex items-center justify-center min-h-screen bg-gray-900">
            <div className="w-80 bg-gray-500 text-white rounded-xl shadow-lg overflow-hidden p-4">
                {/* Name */}
                <h2 className="text-2xl font-bold text-center mb-3 capitalize">{pokemon.name}</h2>

                {/* Type Badges */}
                <div className="flex justify-center gap-2 mb-4 flex-wrap">
                {pokemon?.types?.map((x) => (
                    <span
                    key={x.slot}
                    className="px-3 py-1 rounded-full bg-indigo-600 text-white text-sm capitalize"
                    >
                    {x.type.name}
                    </span>
                ))}
                </div>

                {/* Flip card */}
                    <img
                    className="w-full h-48 object-contain bg-gray-700 rounded-xl mb-4 cursor-pointer transition-transform transform hover:scale-105"
                    src={flipped ? pokemon?.sprites?.back_default : pokemon?.sprites?.front_default}
                    alt={pokemon.name}
                    onMouseEnter={() => setFlipped(true)}
                    onMouseLeave={() => setFlipped(false)}
                    />

                {/* Abilities */}
                <div className="mt-3">
                <h3 className="font-semibold mb-1 text-center">Abilities</h3>
                <div className="flex justify-center flex-wrap gap-2">
                    {pokemon?.abilities?.map((x, i) => (
                    <span
                        key={i}
                        className="px-2 py-1 bg-gray-800 rounded-full text-sm capitalize"
                    >
                        {x.ability.name}
                    </span>
                    ))}
                </div>
                </div>
            </div>
        </div>

    
    </> );
}
 
export default PokeId;