import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Activity, Zap, Dna, Shield, ArrowRight, ChevronDown } from 'lucide-react';
import { Organism3D } from '../components/Organism3D';
import { createInitialOrganism } from '../lib/organismLogic';

export default function LandingPage() {
  const [stats, setStats] = useState({
    organisms: 1247,
    evolved: 89,
    apex: 23,
  });

  const demoOrganism = createInitialOrganism('demo');

  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background 3D Organism */}
        <div className="absolute inset-0 z-0 opacity-20 blur-3xl scale-150">
          <Organism3D organism={{ ...demoOrganism, stage: 'APEX' as any }} />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-4xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
            Live on Solana
          </div>

          <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none">
            YOUR TOKENS ARE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-green">ALIVE</span>
          </h1>

          <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Keep them breathing or watch them die. The first living token protocol where your holdings evolve, mutate, and spread.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/app" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
              Launch App <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#how" className="btn-ghost w-full sm:w-auto">
              How It Works
            </a>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/5">
            <div className="space-y-1">
              <div className="text-3xl font-mono font-bold text-accent-cyan">{stats.organisms}</div>
              <div className="text-xs text-text-tertiary uppercase tracking-widest">Organisms Alive</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-mono font-bold text-accent-cyan">{stats.evolved}</div>
              <div className="text-xs text-text-tertiary uppercase tracking-widest">Evolved Today</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-mono font-bold text-accent-cyan">{stats.apex}</div>
              <div className="text-xs text-text-tertiary uppercase tracking-widest">Apex Predators</div>
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-text-tertiary">
          <ChevronDown className="w-6 h-6" />
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how" className="py-24 px-6 bg-bg-dark">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-display font-bold">How $LIFE Works</h2>
            <p className="text-text-secondary max-w-xl mx-auto">Three simple rules to keep your tokens alive.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-glass space-y-6">
              <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 flex items-center justify-center">
                <Activity className="w-6 h-6 text-accent-cyan" />
              </div>
              <h3 className="text-2xl font-display font-bold">Nurture</h3>
              <p className="text-text-secondary leading-relaxed">
                Check in daily to maintain health. Miss a day, lose health. Miss three days, your organism enters decay. Neglect means death.
              </p>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-cyan" /> Daily check-ins required</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-cyan" /> Health decays over time</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-cyan" /> Feed with tokens to heal</li>
              </ul>
            </div>

            <div className="card-glass space-y-6">
              <div className="w-12 h-12 rounded-xl bg-accent-purple/10 flex items-center justify-center">
                <Dna className="w-6 h-6 text-accent-purple" />
              </div>
              <h3 className="text-2xl font-display font-bold">Evolve</h3>
              <p className="text-text-secondary leading-relaxed">
                Grow through 4 stages from Spore to Apex. Each stage unlocks new abilities. Random mutations create legendary variants.
              </p>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-purple" /> 4 evolution stages</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-purple" /> 30+ unique mutations</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-purple" /> Genetic trait system</li>
              </ul>
            </div>

            <div className="card-glass space-y-6">
              <div className="w-12 h-12 rounded-xl bg-accent-green/10 flex items-center justify-center">
                <Zap className="w-6 h-6 text-accent-green" />
              </div>
              <h3 className="text-2xl font-display font-bold">Spread</h3>
              <p className="text-text-secondary leading-relaxed">
                Infect other wallets to expand your lineage. Build an empire. Top spreaders earn weekly rewards. This is viral growth, literally.
              </p>
              <ul className="space-y-2 text-sm text-text-tertiary">
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-green" /> Infect unlimited wallets</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-green" /> Build infection trees</li>
                <li className="flex items-center gap-2"><ArrowRight className="w-3 h-3 text-accent-green" /> Earn from your network</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Stats Section */}
      <section id="ecosystem" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-display font-bold">Live Ecosystem</h2>
              <p className="text-text-secondary leading-relaxed">
                The Symbiote Protocol is a living, breathing network. Every transaction, every check-in, and every death affects the global population.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-bg-card border border-white/5 space-y-2">
                <div className="text-sm text-text-tertiary uppercase tracking-widest">Average Health</div>
                <div className="text-3xl font-mono font-bold text-accent-green">67.3%</div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-accent-green" style={{ width: '67.3%' }} />
                </div>
              </div>
              <div className="p-6 rounded-2xl bg-bg-card border border-white/5 space-y-2">
                <div className="text-sm text-text-tertiary uppercase tracking-widest">Total Infections</div>
                <div className="text-3xl font-mono font-bold text-accent-cyan">4,329</div>
                <div className="text-xs text-accent-cyan">+89 today</div>
              </div>
            </div>

            <Link to="/app/ecosystem" className="btn-ghost flex items-center justify-center gap-2">
              View Full Stats <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="relative aspect-square rounded-3xl bg-bg-dark border border-white/10 overflow-hidden shadow-2xl">
            <Organism3D organism={{ ...demoOrganism, stage: 'SYMBIOTE' as any, traits: { ...demoOrganism.traits, virulence: 80 } }} />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-bg-black/60 backdrop-blur-md border border-white/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-mono text-text-secondary">SYMBIOTE #4329</span>
                <span className="text-xs font-mono text-accent-cyan">HEALTH: 87%</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-accent-cyan" style={{ width: '87%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
