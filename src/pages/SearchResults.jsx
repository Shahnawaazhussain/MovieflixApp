import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { searchMulti } from '../services/tmdbApi';
import MovieCard from '../components/MovieCard';
import TvShowCard from '../components/TvShowCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function SearchResults() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query') || '';

  const { data, loading, error } = useFetch(
    () =>
      query
        ? searchMulti(query)
        : Promise.resolve({ data: { results: [] } }),
    [query]
  );

  const results = useMemo(
    () => (data?.results || []).filter((item) => item.media_type === 'movie' || item.media_type === 'tv'),
    [data]
  );

  if (!query) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-10 text-center text-slate-300">
        <h2 className="text-xl font-semibold text-white">Search Movieflix</h2>
        <p className="mt-3 text-sm text-slate-400">Enter a keyword using the search bar to discover movies and TV shows.</p>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Search results for “{query}”</h1>
        <p className="text-slate-400">Browse titles that match your keyword.</p>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : results.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-10 text-center text-slate-300">
          <p className="text-lg">No results found for your search.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((item) =>
            item.media_type === 'movie' ? <MovieCard key={`movie-${item.id}`} item={item} /> : <TvShowCard key={`tv-${item.id}`} item={item} />
          )}
        </div>
      )}
    </section>
  );
}

export default SearchResults;
