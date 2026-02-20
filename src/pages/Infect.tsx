import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, Search, Shield, AlertCircle, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Infect() {
  const [target, setTarget] = useState('');
  const [amount, setAmount] = useState('100');

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-display font-bold">Infection Protocol</h1>
        <p className="text-text-secondary max-w-2xl">Spread your lineage by infecting other wallets. Minimum 100 $LIFE required.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Infection Form */}
        <div className="card-glass space-y-8">
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Target Wallet Address</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
                <input 
                  type="text" 
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="Enter Solana address..."
                  className="w-full bg-bg-dark border border-white/10 rounded-xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-accent-cyan transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Infection Load ($LIFE)</label>
              <input 
                type="number" 
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full bg-bg-dark border border-white/10 rounded-xl py-4 px-4 text-sm focus:outline-none focus:border-accent-cyan transition-colors"
              />
              <p className="text-[10px] text-text-tertiary">Higher loads increase success chance based on your Virulence trait.</p>
            </div>

            <button className="btn-primary w-full flex items-center justify-center gap-2">
              <Zap className="w-5 h-5" />
              Execute Infection
            </button>
          </div>

          <div className="p-4 rounded-xl bg-accent-red/10 border border-accent-red/20 flex gap-4">
            <AlertCircle className="w-5 h-5 text-accent-red flex-shrink-0" />
            <p className="text-xs text-accent-red leading-relaxed">
              Infection consumes 5% of the load as biological fuel. If successful, the target organism will be bonded to your lineage.
            </p>
          </div>
        </div>

        {/* Lineage Info */}
        <div className="space-y-8">
          <div className="card-glass space-y-6">
            <h3 className="text-xl font-display font-bold">Your Lineage</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-[10px] text-text-tertiary uppercase tracking-widest">Total Infected</div>
                <div className="text-2xl font-mono font-bold">12</div>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 space-y-1">
                <div className="text-[10px] text-text-tertiary uppercase tracking-widest">Generation</div>
                <div className="text-2xl font-mono font-bold text-accent-cyan">G3</div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold text-text-tertiary uppercase tracking-widest">Recent Successes</h4>
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-bg-dark border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-accent-green" />
                      <span className="text-xs font-mono">0x{Math.random().toString(16).slice(2, 10)}...</span>
                    </div>
                    <span className="text-[10px] text-text-tertiary">2 days ago</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card-glass space-y-4">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent-cyan" />
              <h3 className="text-lg font-display font-bold">Virulence Boosters</h3>
            </div>
            <p className="text-sm text-text-secondary">Your current Virulence (65) gives you a 65% base success chance for infections.</p>
            <div className="w-full h-2 bg-bg-dark rounded-full overflow-hidden">
              <div className="h-full bg-accent-red" style={{ width: '65%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
