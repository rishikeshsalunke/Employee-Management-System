import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // toggle show/hide

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin') {
      onLogin();
    } else {
      setError('Invalid credentials. Try admin/admin');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[url('/image4.avif')] bg-cover bg-center bg-fixed text-white">
      <div className="w-full max-w-2xl bg-white/10 backdrop-blur-[8px] border border-white/20 rounded-2xl shadow-2xl p-16 md:p-20">
        <h2 className="text-5xl md:text-6xl font-bold text-center text-emerald-400 mb-10 drop-shadow-lg">
          Admin Login
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-8">

          <input
            type="text"
            placeholder="Username"
            className="px-6 py-4 rounded bg-slate-700 text-white text-xl md:text-2xl"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              autoComplete="new-password"
              className="px-6 py-4 rounded bg-slate-700 text-white text-xl md:text-2xl w-full"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-emerald-400 transition-colors z-10"
            >
              {showPassword ? <EyeOff size={24} /> : <Eye size={24} />}
            </button>
          </div>

          {error && <p className="text-red-500 text-lg md:text-xl">{error}</p>}

          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-600 text-white rounded px-8 py-4 text-xl md:text-2xl font-semibold shadow-lg transition duration-200"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
