import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { fetchPopularTv, fetchTopRatedTv } from '../services/tmdbApi';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function TvShows() {
  const [popularPage, setPopularPage] = useState(1);
  const [topRatedPage, setTopRatedPage] = useState(1);

  const { data: popularData, loading: popularLoading, error: popularError } = useFetch(
    () => fetchPopularTv(popularPage),
    [popularPage]
  );

  const { data: topRatedData, loading: topRatedLoading, error: topRatedError } = useFetch(
    () => fetchTopRatedTv(topRatedPage),
    [topRatedPage]
  );

  const popularShows = popularData?.results || [];
  const topRatedShows = topRatedData?.results || [];

  return (
    <section className="space-y-14">
      <div className="space-y-4">
        <h1 className="text-3xl font-semibold">Popular TV Shows</h1>
        <p className="max-w-2xl text-slate-400">Discover the series viewers are watching most right now.</p>
      </div>

      {popularLoading ? (
        <LoadingSpinner />
      ) : popularError ? (
        <ErrorMessage message={popularError} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {popularShows.map((item) => (
              <TvShowCard key={item.id} item={item} />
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
        <h2 className="text-3xl font-semibold">Top Rated TV Shows</h2>
        <p className="max-w-2xl text-slate-400">Browse high-rated series from across genres and networks.</p>
      </div>

      {topRatedLoading ? (
        <LoadingSpinner />
      ) : topRatedError ? (
        <ErrorMessage message={topRatedError} />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topRatedShows.map((item) => (
              <TvShowCard key={item.id} item={item} />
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

export default TvShows;
