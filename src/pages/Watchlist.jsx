import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import useWatchlist from '../hooks/useWatchlist';
import { getImageUrl } from '../services/tmdbApi';
import { toast } from 'react-toastify';

function Watchlist() {
  const { watchlist, removeFromWatchlist } = useWatchlist();

  const groupedItems = useMemo(
    () => watchlist.map((item) => ({ ...item })),
    [watchlist]
  );

  const handleRemove = (id, type) => {
    removeFromWatchlist(id, type);
    toast.info('Removed from watchlist');
  };

  if (watchlist.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-10 text-center text-slate-300">
        <h1 className="text-3xl font-semibold text-white">Your watchlist is empty</h1>
        <p className="mt-3 text-sm text-slate-400">Browse movies and TV shows and add them to your list to keep track.</p>
        <div className="mt-6 flex justify-center">
          <Link to="/movies" className="rounded-full bg-red-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
            Explore Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold">Watchlist</h1>
        <p className="text-slate-400">Saved movies and TV shows you want to watch later.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groupedItems.map((item) => (
          <div key={`${item.type}-${item.id}`} className="overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-glow">
            <Link to={item.type === 'movie' ? `/movie/${item.id}` : `/tv-show/${item.id}`} className="block">
              <img src={getImageUrl(item.poster_path)} alt={item.title || item.name} className="h-96 w-full object-cover" />
            </Link>
            <div className="space-y-3 p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-red-500">{item.type === 'movie' ? 'Movie' : 'TV Show'}</p>
                <h2 className="mt-2 text-xl font-semibold text-white">{item.title || item.name}</h2>
                <p className="text-sm text-slate-400">{item.release_date || item.first_air_date}</p>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-slate-200">Rating {item.vote_average?.toFixed(1)}</span>
                <button
                  onClick={() => handleRemove(item.id, item.type)}
                  className="rounded-full bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Watchlist;
