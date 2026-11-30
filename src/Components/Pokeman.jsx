function PokemonCard({pokemon,onSelect}){

    return(
       <>
            <button type="button" onClick={() => onSelect(pokemon.id)} 
                className="group flex flex-col overflow-hidden rounded-xl bg-[#7da84f] p-2 text-center shadow-md transition-transform durationo-150 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-amber-400">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#233312]">
                        <img src={pokemon.img} alt={pokemon.name} loading="lazy" className="h-full w-full object-contain p-2 transition-transform duration-200 group-hover:scale-105"/>
                    </div>

                    <span className="mt-2 truncate px-1 pb-1 text-sm font-bold capitalize tracking-wide text-white sm:text-base">
                        {pokemon.name}
                    </span>
            </button>
       </>
    );
}

export default PokemonCard;