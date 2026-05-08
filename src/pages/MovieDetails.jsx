import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useFetch from '../hooks/useFetch';
import { fetchMovieCredits, fetchMovieDetails, getImageUrl } from '../services/tmdbApi';
import useWatchlist from '../hooks/useWatchlist';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function MovieDetails() {
  const { id } = useParams();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const { data: movie, loading: movieLoading, error: movieError } = useFetch(() => fetchMovieDetails(id), [id]);
  const { data: credits, loading: creditsLoading, error: creditsError } = useFetch(() => fetchMovieCredits(id), [id]);

  const inWatchlist = isInWatchlist(Number(id), 'movie');

  const genres = useMemo(() => movie?.genres?.map((genre) => genre.name).join(', '), [movie]);
  const cast = credits?.cast?.slice(0, 6) || [];

  const handleWatchlistToggle = () => {
    if (!movie) return;
    const item = {
      id: movie.id,
      type: 'movie',
      title: movie.title,
      poster_path: movie.poster_path,
      vote_average: movie.vote_average,
      release_date: movie.release_date,
    };
    if (inWatchlist) {
      removeFromWatchlist(movie.id, 'movie');
      toast.success('Removed from watchlist');
    } else {
      addToWatchlist(item);
      toast.success('Movie added to watchlist');
    }
  };

  if (movieLoading || creditsLoading) {
    return <LoadingSpinner />;
  }

  if (movieError) {
    return <ErrorMessage message={movieError} />;
  }

  return (
    <section className="space-y-10">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glow">
          <img src={getImageUrl(movie?.poster_path, 'w500')} alt={movie?.title} className="w-full rounded-3xl object-cover" />
          <button
            onClick={handleWatchlistToggle}
            className={`w-full rounded-full px-5 py-3 text-sm font-semibold transition ${
              inWatchlist ? 'bg-white text-slate-950 hover:bg-white/90' : 'bg-red-600 text-white hover:bg-red-500'
            }`}
          >
            {inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
          </button>
          <div className="space-y-3 rounded-3xl bg-slate-900/80 p-5 text-slate-300">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Release</span>
              <span className="text-sm">{movie?.release_date}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Runtime</span>
              <span className="text-sm">{movie?.runtime} min</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Rating</span>
              <span className="text-sm">{movie?.vote_average?.toFixed(1)}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Genres</span>
              <span className="max-w-[180px] text-right text-sm text-slate-200">{genres || 'N/A'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <div className="flex flex-col gap-3">
              <span className="text-xs uppercase tracking-[0.24em] text-red-500">Movie Details</span>
              <h1 className="text-4xl font-semibold">{movie?.title}</h1>
              <p className="max-w-3xl text-slate-300 leading-7">{movie?.overview}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-3xl bg-slate-900/80 p-5">
                <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Production</h3>
                <p className="text-sm text-slate-200">{movie?.production_companies?.slice(0, 3).map((company) => company.name).join(', ') || 'N/A'}</p>
              </div>
              <div className="space-y-2 rounded-3xl bg-slate-900/80 p-5">
                <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Status</h3>
                <p className="text-sm text-slate-200">{movie?.status}</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/80 p-8 shadow-glow">
            <h2 className="text-2xl font-semibold">Cast</h2>
            {creditsError ? (
              <ErrorMessage message={creditsError} />
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {cast.map((actor) => (
                  <div key={actor.cast_id} className="rounded-3xl bg-slate-900/80 p-4">
                    <p className="font-semibold text-white">{actor.name}</p>
                    <p className="text-sm text-slate-400">as {actor.character}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default MovieDetails;
