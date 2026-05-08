import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function SearchBar({ className = '' }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      toast.warn('Please enter a search query');
      return;
    }
    navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    setQuery('');
  }

  return (
    <form onSubmit={handleSubmit} className={`${className} flex w-full items-center gap-2`}>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="w-full rounded-full border border-white/10 bg-slate-900/95 px-4 py-3 text-sm text-white outline-none transition focus:border-red-500"
        placeholder="Search movies or TV shows"
        aria-label="Search movies or TV shows"
      />
      <button
        type="submit"
        className="rounded-full bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
