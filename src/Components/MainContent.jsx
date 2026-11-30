import { useEffect, useState } from "react";
import PokemonCard from "./Pokeman";

const POKEMON_IDS =[1,4,7,25,39,52,54,65,94,131,143,149];

function shuffleArray(items){
    
    const copy = [...items];

    for(let i = copy.length -1; i > 0; i -= 1){
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i],copy[j]] = [copy[j],copy[i]];
    }

    return copy;
}

async function fetchPokemonCards(ids) {
    
    const responses = await Promise.all(
        ids.map(async (id) => {
            const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
            if(!res.ok){
                throw new Error(`Failed to fetch Pokemon #${id}`);
            }
            const data = await res.json();

            return {
                id:data.id,
                name:data.name.replace(/-/g,''),
                img:data.sprites?.other?.['official-artwork']?.front_default || data.sprites?.front_default,
            };
        })
    );
    return responses;
}

async function loadCards({
    ids = POKEMON_IDS,
    setCards,
    setError,
    setIsLoading,
    isCancelled = () => false,
}){
    try{
        setIsLoading(true);
        setError('');
        
        const fetched = await fetchPokemonCards(ids);

        if(!isCancelled()){
            setCards(shuffleArray(fetched));
        }
    }catch(err){
        if(!isCancelled()){
            setError(err.message || 'Could not load Pokemon cards.');
        }
    }finally{
        if(!isCancelled()){
            setIsLoading(false);
        }
    }
}

export default function MainContent({onCardSelect}){

    const [cards,setCards] = useState([]);
    const [isLoading,setIsLoading] = useState(true);
    const [error,setError] = useState('');

    useEffect(() => {
        let ignore = false;

        loadCards({
            ids:POKEMON_IDS,
            setCards,
            setError,
            setIsLoading,
            isCancelled: () => ignore,
        });

        return () => {
            ignore = true;
        };
    }, []);

    function handleCardClick(pokemonId){
        setCards((prevCards) => shuffleArray(prevCards));
        if(onCardSelect){
            onCardSelect(pokemonId);
        }
    }

    //debugging
    console.log('Cards in MainContent:',cards);

    function renderPokemonGrid(){
       return(
             <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {cards.map((pokemon) =>(
                    <PokemonCard key={pokemon.id} pokemon={pokemon} onSelect={handleCardClick}/>
                ))}
            </div>
       );
    }

    return(
        <section>
            {isLoading &&(
                <p className="py-10 text-center font-semibold text-amber-300">
                    Loading Pokemon cards...
                </p>
            )}
            {!isLoading && error && (
                <p className="py-10 text-center font-semibold text-red-300">{error}</p>
            )}

            {!isLoading && !error && renderPokemonGrid()}
        </section>
    )
    
}
