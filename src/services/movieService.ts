import axios from "axios";
import type { Movie } from "../types/movie";

interface FetchMoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const movieApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

const fetchMovies = async (query: string): Promise<Movie[]> => {
  const params = {
    query,
    include_adult: false,
    language: "en-US",
    page: 1,
  };

  const response = await movieApi.get<FetchMoviesResponse>("/search/movie", {
    params,
  });

  return response.data.results;
};

export default fetchMovies;
