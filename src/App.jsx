import "./App.css";
import MovieListWidget from "./components/MovieListWidget";
import movies from "./data/movies";

function App() {
  return (
    <div className="App">
      <section className="movie-list-section">
        <MovieListWidget data={movies} />
      </section>
    </div>
  );
}

export default App;
