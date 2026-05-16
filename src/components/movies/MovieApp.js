import { useState } from "react";
import movies from "../data/movies";
import "./MovieApp.css";



function MovieApp() {
    const [darkMode, setDarkMode] = useState(false);
    const [search, setSearch] = useState("");
    const filteredMovies = movies.filter((movie) =>
        movie.title.toLowerCase().includes(search.toLowerCase())
    );
    const [favorites, setFavorites] = useState([]);
    function toggleFavorite(movie) {
        const exist = favorites.find(
            (fav) => fav.id === movie.id
        );

        if (exist) {
            setFavorites(
                favorites.filter((fav) => fav.id !== movie.id)
            );
        }
        else {
            setFavorites([...favorites, movie]);
        }
    }
    return (
        <div className={darkMode ? "movie-app dark" : "movie-app"}>
            <button
                className="theme-btn"
                onClick={() => setDarkMode(!darkMode)}
            >
                {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
            <h2 className="movie-title">Favourite Movies</h2>

            {
                favorites.map((movie) => (
                    <p key={movie.id}>
                        ❤️ {movie.title}
                    </p>
                ))
            }
            <input
                className="search-input"
                type="text"
                placeholder="Search movie"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="movie-sections">

                {/* LEFT SIDE */}
                <div className="movies-list">

                    <h2 className="section-title">
                        Matching Movies
                    </h2>
                    {
                        search.length === 0 ? (
                            <p>Start typing...</p>
                        ) : filteredMovies.length === 0 ? (
                            <p>no movies found</p>
                        ) : (
                            filteredMovies.map((movie) => (
                                <div key={movie.id}>

                                    <h3>{movie.title}</h3>

                                    <button className="favorite-btn" onClick={() => toggleFavorite(movie)}>
                                        Favorite
                                    </button>

                                </div>
                            ))
                        )

                    }

                </div>

                {/* RIGHT SIDE */}
                <div className="favorite-list">

                    <h2 className="section-title">
                        Favorite Movies
                    </h2>
                    {favorites.length === 0 ? (
                        <p className="empty-text">
                            No favorites yet
                        </p>
                    ) : (
                        favorites.map((movie) => (
                            <div
                                className="favorite-item"
                                key={movie.id}
                            >
                                ❤️ {movie.title}
                            </div>
                        ))
                    )}
                </div>

            </div>

        </div>
    );
}

export default MovieApp;