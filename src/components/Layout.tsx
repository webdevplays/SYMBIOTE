import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Dna, Zap, Users, LayoutDashboard, BookOpen } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isApp = location.pathname.startsWith('/app');

  const navItems = [
    { name: 'Dashboard', path: '/app', icon: LayoutDashboard },
    { name: 'Ecosystem', path: '/app/ecosystem', icon: Activity },
    { name: 'Infect', path: '/app/infect', icon: Zap },
    { name: 'Breed', path: '/app/breed', icon: Dna },
    { name: 'Leaderboard', path: '/app/leaderboard', icon: Users },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-bg-black text-text-primary">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-white/10 bg-bg-black/80 backdrop-blur-md flex items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent-cyan rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,255,242,0.5)]">
            <Activity className="w-5 h-5 text-bg-black" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter text-accent-cyan">SYMBIOTE</span>
        </Link>

        {isApp ? (
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium transition-colors hover:text-accent-cyan",
                  location.pathname === item.path ? "text-accent-cyan" : "text-text-secondary"
                )}
              >
                <item.icon className="w-4 h-4" />
                {item.name}
              </Link>
            ))}
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8">
            <a href="#how" className="text-sm font-medium text-text-secondary hover:text-accent-cyan transition-colors">How It Works</a>
            <a href="#ecosystem" className="text-sm font-medium text-text-secondary hover:text-accent-cyan transition-colors">Ecosystem</a>
            <a href="#tokenomics" className="text-sm font-medium text-text-secondary hover:text-accent-cyan transition-colors">Tokenomics</a>
          </div>
        )}

        <div className="flex items-center gap-4 wallet-adapter-custom">
          <WalletMultiButton />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 pt-16">
        {children}
      </main>

      {/* Footer */}
      {!isApp && (
        <footer className="border-t border-white/10 bg-bg-dark py-12 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Activity className="w-6 h-6 text-accent-cyan" />
                <span className="font-display font-bold text-lg tracking-tighter text-accent-cyan">SYMBIOTE</span>
              </div>
              <p className="text-sm text-text-tertiary leading-relaxed">
                The first living token protocol on Solana. Your tokens are alive. Keep them breathing.
              </p>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold mb-4 uppercase tracking-widest">Protocol</h4>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li><Link to="/app" className="hover:text-accent-cyan transition-colors">Launch App</Link></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Whitepaper</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold mb-4 uppercase tracking-widest">Community</h4>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Telegram</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold mb-4 uppercase tracking-widest">Resources</h4>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li><a href="#" className="hover:text-accent-cyan transition-colors">How It Works</a></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">Tokenomics</a></li>
                <li><a href="#" className="hover:text-accent-cyan transition-colors">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center gap-4">
            <p className="text-xs text-text-tertiary">© 2026 Symbiote Protocol. All rights reserved.</p>
            <p className="text-xs text-text-tertiary italic">Not financial advice. Organisms may die.</p>
          </div>
        </footer>
      )}
    </div>
  );
}
