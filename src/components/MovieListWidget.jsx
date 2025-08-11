import React from "react";
import MovieCard from "./MovieCard";

const MovieListWidget = ({ data }) => {
  return (
    <div>
      <h1 className="text-[40px] text-black font-normal mb-16 ">
        Movie List Section
      </h1>
      <div className="movie-wrap">
        {data &&
          data.map((e, i) => (
            <div key={i} className="movie-item">
              <MovieCard data={e} />
            </div>
          ))}
      </div>
    </div>
  );
};

export default MovieListWidget;
