function Navbar({score = 0,bestScore = 0}){

    return(
        <nav className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#060805] via-[#13260c] to-[#060805] px-6 py-4">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-amber-500 sm:text-5xl">
                    Pokemon Memory Game
                </h1>
            </div>
            <div className="flex flex-col items-start text-left font-semibold leading-snug text-amber-500">
                <p>Score: {score}</p>
                <p>Best Score: {bestScore}</p>
            </div>
        </nav>
    );
}

export default Navbar;