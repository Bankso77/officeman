import { useState } from "react";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden bg-blue-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.1),_transparent_20%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.08),_transparent_25%)]" />
      <div className="relative flex flex-col items-center justify-center min-h-screen">
        <div className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-8 shadow-2xl shadow-slate-300/20 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/src/assets/microsoft_logo_564db913a7fa0ca42727161c6d031bef.svg"
              alt="Microsoft"
              className="h-6"
            />
            <span className="text-slate-700 text-lg font-semibold">Microsoft</span>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              try {
                const response = await fetch('/api/login', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  credentials: 'include',
                  body: JSON.stringify({ username, password }),
                });
                const data = await response.json();
                alert(data.message);
              } catch (error) {
                console.error('Error:', error);
                alert('Failed to submit login');
              }
            }}
            className="space-y-6"
          >
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 mb-2">Sign in</h1>
            <p className="text-sm text-slate-600 mb-8">Use your Microsoft account to sign in.</p>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-slate-700">Email, phone, or username</label>
              <input
                type="text"
                placeholder="Email, phone, or username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div className="space-y-4 mt-5">
              <label className="block text-sm font-medium text-slate-700">Password</label>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200"
              />
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <a href="#" className="text-sm text-blue-600 hover:underline">
                Forgot password?
              </a>
             
            </div>

            <button
              type="submit"
              className="mt-8 w-full rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/10 transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              Sign in
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}