import movies from "../data/movies";

const movielist = movies.filter((movie) => movie.title === "Doctor Strange" || movie.title === "Luke Cage" || movie.title === "Assassin's Creed");



function movieList() {
    return (
        <div className="flex flex-col items-center w-full h-full bg-gray-100 py-17">
            <h1 className="text-4xl font-bold text-black">Movie List Section</h1>

            {movielist.map((movie)=>{
                return <div className="key={movie.title} container flex items-start gap-4 bg-white w-100 h-62.5 mt-17 border-rounded  rounded-lg shadow">
                <img
                    src={movie.image}
                    alt={movie.title}
                    className="w-36 h-34 object-cover rounded-xl py-4.5 px-3.5"
                />
                <div className="flex flex-col text-xl text-black pt-6">
                    <p><span className="font-semibold ">Title:</span> {movie.title}</p>
                    <p className ="pt-2"><span className="font-semibold">Year:</span> {movie.year}</p>
                    <p className ="pt-2"><span className="font-semibold">Runtime:</span> {movie.runtime}</p>
        
                    <p className="flex items-center gap-2 mt-1 pt-2">
                    <span className="font-semibold">Genres:</span>
                    
                    {movie.genres.map((genre, index) => (
                        <span key={index} className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full">{genre}</span>
                    ))}
                    </p>

                    <p className = "pt-2"><span className="font-semibold">IMDB Ratings:</span> {movie.imdbRating}</p>
                    <p className = "pt-2"><span className="font-semibold">IMDB Votes:</span> {movie.imdbVotes}</p>
                </div>
            </div>
            })}
            


        </div>
    );
}


export default movieList
