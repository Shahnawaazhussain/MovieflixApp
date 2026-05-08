import { memo } from 'react';
import { Link } from 'react-router-dom';
import { getImageUrl } from '../services/tmdbApi';

function TvShowCard({ item }) {
  const title = item.name || item.title;
  const date = item.first_air_date || item.release_date || 'Unknown';

  return (
    <Link
      to={`/tv-show/${item.id}`}
      className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 shadow-glow transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
    >
      <div className="relative overflow-hidden">
        <img
          src={getImageUrl(item.poster_path)}
          alt={title}
          className="h-72 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 to-transparent px-4 py-4 text-white">
          <p className="text-sm text-slate-300">{date}</p>
          <h3 className="mt-1 text-lg font-semibold">{title}</h3>
        </div>
      </div>
      <div className="flex items-center justify-between px-4 py-4 text-sm text-slate-300">
        <span className="rounded-full bg-white/10 px-3 py-1">Rating {item.vote_average?.toFixed(1) || 'N/A'}</span>
        <span className="text-xs uppercase tracking-wide text-slate-400">TV Show</span>
      </div>
    </Link>
  );
}

export default memo(TvShowCard);
