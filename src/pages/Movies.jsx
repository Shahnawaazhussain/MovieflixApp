import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { fetchPopularMovies, fetchTopRatedMovies } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Movies() {
  const [popularPage, setPopularPage] = useState(1);
  const [topRatedPage, setTopRatedPage] = useState(1);

  const { data: popularData, loading: popularLoading, error: popularError } = useFetch(
    () => fetchPopularMovies(popularPage),
    [popularPage]
  );

  const { data: topRatedData, loading: topRatedLoading, error: topRatedError } = useFetch(
    () => fetchTopRatedMovies(topRatedPage),
    [topRatedPage]
  );

  const popularMovies = popularData?.results || [];
  const topRatedMovies = topRatedData?.results || [];

  return (
    <section className="space-y-14">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Popular Movies</h1>
        <p className="max-w-2xl text-slate-400">Browse the most popular movies on TMDB with page-based navigation.</p>
      </div>

      {popularLoading ? (
        <LoadingSpinner />
      ) : popularError ? (
        <ErrorMessage message={popularError} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularMovies.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-5 text-sm text-slate-300">
            <span>Page {popularPage}</span>
            <div className="flex gap-3">
              <button
                disabled={popularPage === 1}
                onClick={() => setPopularPage((page) => Math.max(page - 1, 1))}
                className="rounded-full bg-white/5 px-4 py-2 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => setPopularPage((page) => page + 1)}
                className="rounded-full bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
              >
                Load More
              </button>
            </div>
          </div>
        </>
      )}

      <div className="space-y-4">
        <h2 className="text-3xl font-semibold">Top Rated Movies</h2>
        <p className="max-w-2xl text-slate-400">Find the highest-rated movies and discover critics' favorites.</p>
      </div>

      {topRatedLoading ? (
        <LoadingSpinner />
      ) : topRatedError ? (
        <ErrorMessage message={topRatedError} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topRatedMovies.map((item) => (
              <MovieCard key={item.id} item={item} />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-5 text-sm text-slate-300">
            <span>Page {topRatedPage}</span>
            <div className="flex gap-3">
              <button
                disabled={topRatedPage === 1}
                onClick={() => setTopRatedPage((page) => Math.max(page - 1, 1))}
                className="rounded-full bg-white/5 px-4 py-2 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>
              <button
                onClick={() => setTopRatedPage((page) => page + 1)}
                className="rounded-full bg-red-600 px-4 py-2 text-white transition hover:bg-red-500"
              >
                Load More
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Movies;
