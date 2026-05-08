import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import useFetch from '../hooks/useFetch';
import { fetchTvCredits, fetchTvDetails, getImageUrl } from '../services/tmdbApi';
import useWatchlist from '../hooks/useWatchlist';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function TvShowDetails() {
  const { id } = useParams();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  const { data: show, loading: showLoading, error: showError } = useFetch(() => fetchTvDetails(id), [id]);
  const { data: credits, loading: creditsLoading, error: creditsError } = useFetch(() => fetchTvCredits(id), [id]);

  const inWatchlist = isInWatchlist(Number(id), 'tv');
  const genres = useMemo(() => show?.genres?.map((genre) => genre.name).join(', '), [show]);
  const cast = credits?.cast?.slice(0, 6) || [];

  const handleWatchlistToggle = () => {
    if (!show) return;
    const item = {
      id: show.id,
      type: 'tv',
      name: show.name,
      poster_path: show.poster_path,
      vote_average: show.vote_average,
      first_air_date: show.first_air_date,
    };
    if (inWatchlist) {
      removeFromWatchlist(show.id, 'tv');
      toast.success('Removed from watchlist');
    } else {
      addToWatchlist(item);
      toast.success('TV show added to watchlist');
    }
  };

  if (showLoading || creditsLoading) {
    return <LoadingSpinner />;
  }

  if (showError) {
    return <ErrorMessage message={showError} />;
  }

  return (
    <section className="space-y-10">
      <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6 rounded-3xl border border-white/10 bg-slate-950/80 p-6 shadow-glow">
          <img src={getImageUrl(show?.poster_path, 'w500')} alt={show?.name} className="w-full rounded-3xl object-cover" />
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
              <span className="text-sm uppercase text-slate-400">First aired</span>
              <span className="text-sm">{show?.first_air_date}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Seasons</span>
              <span className="text-sm">{show?.number_of_seasons}</span>
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm uppercase text-slate-400">Episodes</span>
              <span className="text-sm">{show?.number_of_episodes}</span>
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
              <span className="text-xs uppercase tracking-[0.24em] text-red-500">TV Show Details</span>
              <h1 className="text-4xl font-semibold">{show?.name}</h1>
              <p className="max-w-3xl text-slate-300 leading-7">{show?.overview}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2 rounded-3xl bg-slate-900/80 p-5">
                <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Network</h3>
                <p className="text-sm text-slate-200">{show?.networks?.map((network) => network.name).join(', ') || 'N/A'}</p>
              </div>
              <div className="space-y-2 rounded-3xl bg-slate-900/80 p-5">
                <h3 className="text-sm uppercase tracking-[0.2em] text-slate-400">Rating</h3>
                <p className="text-sm text-slate-200">{show?.vote_average?.toFixed(1)}</p>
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

export default TvShowDetails;
