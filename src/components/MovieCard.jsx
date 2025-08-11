import React from "react";

const MovieCard = ({ data }) => {
  return (
    <div className="card-container">
      <div className="row_left w-[100px]">
        <img
          className="w-[100px] h-[100px] rounded-xl object-cover"
          src={data.image}
          alt={data.title}
        />
      </div>
      <div className="row_right">
        <div className="card-detail">Title: {data.title}</div>
        <div className="card-detail">Year: {data.year}</div>
        <div className="card-detail">Runtime: {data.runtime}</div>
        <div className="card-detail flex ">
          <div className="card-detail">Genres:</div>
          <div className="w-full flex flex-wrap">
            {data.genres.map((e, i) => (
              <span key={i} className="genres-status">
                {e}
              </span>
            ))}
          </div>
        </div>
        <div className="card-detail">IMDB Ratings: {data.imdbRating}</div>
        <div className="card-detail">IMDB Votes: {data.imdbVotes}</div>
      </div>
    </div>
  );
};

export default MovieCard;
