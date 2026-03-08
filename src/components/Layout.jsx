import { Link, useLocation } from 'react-router-dom';

const NAV = [
  { to: '/onboarding', label: 'Onboarding' },
  { to: '/chat', label: 'Chat' },
  { to: '/calculator', label: 'Calculator' },
];

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex-shrink-0 bg-burgundy text-white shadow-md">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-bold text-lg tracking-tight">
              AI Wealth Coach
            </Link>
            <div className="flex gap-1">
              {NAV.map(({ to, label }) => (
                <Link
                  key={to}
                  to={to}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === to
                      ? 'bg-white/20 text-white'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
    </div>
  );
}
