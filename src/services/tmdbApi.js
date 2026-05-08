import axios from 'axios';

const apiKey = import.meta.env.VITE_TMDB_API_KEY;
const baseURL = 'https://api.themoviedb.org/3';
const imageBase = 'https://image.tmdb.org/t/p';

const api = axios.create({
  baseURL,
  params: {
    api_key: apiKey,
    language: 'en-US',
  },
});

export const getImageUrl = (path, size = 'w500') =>
  path ? `${imageBase}/${size}${path}` : 'https://via.placeholder.com/500x750?text=No+Image';

export const fetchTrendingMovies = () => api.get('/trending/movie/week');
export const fetchPopularMovies = (page = 1) => api.get('/movie/popular', { params: { page } });
export const fetchTopRatedMovies = (page = 1) => api.get('/movie/top_rated', { params: { page } });
export const fetchPopularTv = (page = 1) => api.get('/tv/popular', { params: { page } });
export const fetchTopRatedTv = (page = 1) => api.get('/tv/top_rated', { params: { page } });
export const searchMulti = (query, page = 1) =>
  api.get('/search/multi', { params: { query, page, include_adult: false } });
export const fetchMovieDetails = (id) => api.get(`/movie/${id}`, { params: { append_to_response: 'videos' } });
export const fetchTvDetails = (id) => api.get(`/tv/${id}`, { params: { append_to_response: 'videos' } });
export const fetchMovieCredits = (id) => api.get(`/movie/${id}/credits`);
export const fetchTvCredits = (id) => api.get(`/tv/${id}/credits`);
