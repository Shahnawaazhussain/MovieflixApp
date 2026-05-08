import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#04070f] py-8 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>© {new Date().getFullYear()} Movieflix. Crafted for cinematic tracking.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/" className="hover:text-white">
            Home
          </Link>
          <Link to="/movies" className="hover:text-white">
            Movies
          </Link>
          <Link to="/tv-shows" className="hover:text-white">
            TV Shows
          </Link>
          <a href="https://www.themoviedb.org" target="_blank" rel="noreferrer" className="hover:text-white">
            TMDB
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
