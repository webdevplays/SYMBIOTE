import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Dna, Search, Heart, AlertTriangle, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Breed() {
  const [partner, setPartner] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-display font-bold">Genetic Breeding</h1>
        <p className="text-text-secondary max-w-2xl">Combine two SYMBIOTE+ organisms to create a new SPORE. Costs 500 $LIFE (burned).</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
        {/* Parent 1 */}
        <div className="card-glass space-y-6 text-center">
          <div className="text-xs font-bold text-accent-cyan uppercase tracking-widest">Parent 1 (You)</div>
          <div className="aspect-square rounded-2xl bg-bg-dark border border-white/5 flex items-center justify-center">
            <Dna className="w-12 h-12 text-accent-cyan animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold">SYMBIOTE #4329</div>
            <div className="text-xs text-text-tertiary">Resilience: 78</div>
          </div>
        </div>

        {/* Breeding Action */}
        <div className="space-y-8 text-center">
          <div className="flex justify-center">
            <div className="w-16 h-16 rounded-full bg-accent-gold/10 border border-accent-gold/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-accent-gold" />
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Partner Wallet</label>
              <input 
                type="text" 
                value={partner}
                onChange={(e) => setPartner(e.target.value)}
                placeholder="Enter partner address..."
                className="w-full bg-bg-dark border border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:border-accent-gold transition-colors text-center"
              />
            </div>

            <button className="btn-primary w-full bg-accent-gold text-bg-black hover:bg-white shadow-[0_0_20px_rgba(255,215,0,0.4)] hover:shadow-[0_0_40px_rgba(255,215,0,0.6)]">
              Initiate Breeding
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-text-tertiary text-xs">
            <AlertTriangle className="w-4 h-4" />
            500 $LIFE will be burned
          </div>
        </div>

        {/* Parent 2 */}
        <div className="card-glass space-y-6 text-center">
          <div className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Parent 2 (Partner)</div>
          <div className="aspect-square rounded-2xl bg-bg-dark border border-white/5 flex items-center justify-center border-dashed">
            {partner ? (
               <Dna className="w-12 h-12 text-text-tertiary" />
            ) : (
              <Search className="w-8 h-8 text-text-tertiary" />
            )}
          </div>
          <div className="space-y-1">
            <div className="text-sm font-bold">{partner ? 'VALIDATING...' : 'SELECT PARTNER'}</div>
            <div className="text-xs text-text-tertiary">---</div>
          </div>
        </div>
      </div>

      {/* Genetic Preview */}
      <div className="card-glass space-y-8">
        <h3 className="text-xl font-display font-bold">Genetic Compatibility</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <p className="text-sm text-text-secondary leading-relaxed">
              Breeding averages the traits of both parents with a random variance of ±10. Offspring have a 30% chance to inherit any active mutations from either parent.
            </p>
            <div className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="text-xs font-bold text-accent-gold uppercase tracking-widest mb-4">Potential Mutations</div>
              <div className="flex gap-2">
                <div className="px-3 py-1 rounded-full bg-accent-gold/10 border border-accent-gold/20 text-[10px] text-accent-gold font-bold">REGENERATOR (30%)</div>
                <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] text-text-tertiary font-bold">NEW MUTATION (5%)</div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Projected Offspring Traits</h4>
            <div className="space-y-3">
              <ProjectedTrait label="Resilience" value={65} />
              <ProjectedTrait label="Virulence" value={58} />
              <ProjectedTrait label="Adaptability" value={72} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectedTrait({ label, value }: { label: string, value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-[10px] font-mono">
        <span className="text-text-tertiary">{label}</span>
        <span className="text-text-secondary">~{value}</span>
      </div>
      <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
        <div className="h-full bg-text-tertiary opacity-50" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
