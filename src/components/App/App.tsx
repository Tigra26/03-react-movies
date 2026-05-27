import css from "./App.module.css";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

import SearchBar from "../SearchBar/SearchBar";
import fetchMovies from "../../services/movieService";
import type { Movie } from "../../types/movie";
import MovieGrid from "../MovieGrid/MovieGrid";
import Loader from "../Loader/Loader";
import ErrorMessage from "../ErrorMessage/ErrorMessage";
import MovieModal from "../MovieModal/MovieModal";

export default function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loader, setLoader] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSearch = async (query: string) => {
    try {
      setMovies([]);

      setLoader(true);
      setIsError(false);
      const foundMovies = await fetchMovies(query);

      if (foundMovies.length === 0) {
        toast.error("No movies found for your request.");
        return;
      }

      setMovies(foundMovies);
    } catch (error) {
      setIsError(true);
      console.log(error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoader(false);
    }
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => {
    setSelectedMovie(null);
  };

  return (
    <div className={css["app"]}>
      <SearchBar onSubmit={handleSearch} />
      <Toaster position="top-center" />
      <MovieGrid movies={movies} onSelect={handleSelectMovie} />
      {selectedMovie !== null && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}
      {loader && <Loader />}
      {isError && <ErrorMessage />}
    </div>
  );
}
