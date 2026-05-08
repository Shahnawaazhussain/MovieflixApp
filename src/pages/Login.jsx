import { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-toastify';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from || '/watchlist';

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = login({ username, password });

    if (result.success) {
      toast.success('Login successful');
      navigate(from, { replace: true });
    } else {
      toast.error(result.message || 'Login failed');
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-10 shadow-glow">
      <div className="space-y-3 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-red-500">Member Access</p>
        <h1 className="text-4xl font-semibold">Secure login</h1>
        <p className="text-slate-400">Use the demo credentials to access your watchlist.</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="admin"
            className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none transition focus:border-red-500"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-slate-300" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="password123"
            className="w-full rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-3 text-white outline-none transition focus:border-red-500"
          />
        </div>
        <button type="submit" className="w-full rounded-full bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500">
          Login
        </button>
      </form>
      <div className="mt-6 rounded-3xl bg-slate-900/80 p-5 text-sm text-slate-400">
        <p className="font-medium text-slate-200">Demo Credentials</p>
        <p>Username: <span className="text-slate-100">admin</span></p>
        <p>Password: <span className="text-slate-100">password123</span></p>
      </div>
    </div>
  );
}

export default Login;
