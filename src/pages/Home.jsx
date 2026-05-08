import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { fetchPopularTv, fetchTrendingMovies } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Home() {
  const {
    data: trendingData,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(fetchTrendingMovies, []);

  const {
    data: popularTvData,
    loading: tvLoading,
    error: tvError,
  } = useFetch(() => fetchPopularTv(1), []);

  const trendingMovies = trendingData?.results || [];
  const popularTvShows = popularTvData?.results || [];
  const heroMovie = trendingMovies[0];

  return (
    <section className="space-y-12">
      <div className="relative overflow-hidden rounded-[2rem] bg-slate-950/90 shadow-glow">
        {heroMovie ? (
          <div className="relative h-[520px] overflow-hidden rounded-[2rem] bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(7,12,26,0.7), rgba(7,12,26,0.9)), url(https://image.tmdb.org/t/p/original${heroMovie.backdrop_path})` }}>
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/70 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-center gap-6 px-6 py-12 text-white sm:px-14 lg:px-24">
              <div className="max-w-xl space-y-4">
                <p className="text-sm uppercase tracking-[0.4em] text-red-500">Now Trending</p>
                <h1 className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{heroMovie.title || heroMovie.name}</h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                  {heroMovie.overview}
                </p>
                <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
                  <span className="rounded-full bg-white/10 px-4 py-2">Rating {heroMovie.vote_average?.toFixed(1)}</span>
                  <span className="rounded-full bg-white/10 px-4 py-2">{heroMovie.release_date || heroMovie.first_air_date}</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to={`/movie/${heroMovie.id}`} className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
                  View Details
                </Link>
                <Link to="/movies" className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm text-slate-100 transition hover:border-red-500 hover:text-white">
                  Browse Movies
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-[520px] items-center justify-center bg-slate-950/80">
            <LoadingSpinner />
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Trending Movies</h2>
            <p className="text-sm text-slate-400">Catch the most talked-about titles this week.</p>
          </div>
          <Link to="/movies" className="text-sm text-red-500 transition hover:text-red-400">
            View all movies
          </Link>
        </div>
        {trendingLoading ? (
          <LoadingSpinner />
        ) : trendingError ? (
          <ErrorMessage message={trendingError} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {trendingMovies.slice(0, 8).map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Popular TV Shows</h2>
            <p className="text-sm text-slate-400">Explore popular series with the biggest audiences.</p>
          </div>
          <Link to="/tv-shows" className="text-sm text-red-500 transition hover:text-red-400">
            Browse TV shows
          </Link>
        </div>
        {tvLoading ? (
          <LoadingSpinner />
        ) : tvError ? (
          <ErrorMessage message={tvError} />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularTvShows.slice(0, 8).map((item) => (
              <TvShowCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Home;
