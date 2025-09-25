'use client'
import { useEffect, useState } from "react"
import Link from 'next/link';


const Navbar = () => {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState([])

    const handleSearch=() => {}

    useEffect(() => {

        if (!query) {
            setResults([]) // clear dropdown when query is empty
            return
        }
        const handler = setTimeout(() => {
        if (query) {
            console.log("Debounced input:", query)
            // setQuery(query)
            const fetchData = async()=> {
                const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=649`)
                const data = await res.json()
                console.log(data)
                const filtered = data.results.filter(p =>
                    p.name.includes(query)
                )
                console.log(filtered)
                setResults(filtered)
                
            }
            fetchData()
        }
        }, 500)

        
        return () => clearTimeout(handler)


    }, [query]) // run effect whenever query changes

    return ( <>
        <nav className="bg-gray-900 text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                {/* Logo / Brand */}
                <div className="flex-shrink-0">
                    <Link href="/">
                    <span className="text-2xl font-bold text-yellow-400 cursor-pointer">
                        PokéDex
                    </span>
                    </Link>
                </div>

                {/* Search Bar */}
                <div className="flex-1 flex justify-center px-2">
                    {/* Relative wrapper for dropdown positioning */}
                    <div className="w-full max-w-lg relative">
                    <form onSubmit={handleSearch} className="flex">
                        <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search Pokémon..."
                        className="w-full px-4 py-2 rounded-l-md border-none focus:outline-none ring-2 ring-yellow-400 text-white"
                        />
                        <button
                        type="submit"
                        className="bg-yellow-400 hover:bg-yellow-500 px-4 py-2 rounded-r-md font-semibold transition"
                        >
                        Search
                        </button>
                    </form>

                    {/* Dropdown below the input */}
                    {results.length > 0 ? (
                        <ul className="absolute top-full left-0 right-0 bg-gray-800 mt-1 rounded-md max-h-60 overflow-y-auto shadow-lg z-10">
                        {results.map((p) => (
                            <li
                            key={p.name}
                            className="px-4 py-2 hover:bg-yellow-500 hover:text-gray-900 cursor-pointer"
                            >
                            <Link href={`/${p.name}`} onClick={() => setQuery("")}>
                                {p.name}
                            </Link>
                            </li>
                        ))}
                        </ul>
                    ) : query ? (<ul className="absolute top-full left-0 right-0 bg-gray-800 mt-1 rounded-md max-h-60 overflow-y-auto shadow-lg z-10">
                        <li className="px-4 py-2 hover:bg-yellow-500 hover:text-gray-900 cursor-pointer">
                            <p>No match for your query</p>
                        </li>
                        </ul>) : null}
                    </div>
                </div>
                </div>
            </div>
        </nav>

    
    
    </> );
}
 
export default Navbar;