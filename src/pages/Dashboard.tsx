import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Activity, Zap, Dna, Shield, Heart, Clock, TrendingUp, AlertTriangle, Wallet } from 'lucide-react';
import { Organism3D } from '../components/Organism3D';
import { Organism, Stage } from '../types';
import { createInitialOrganism, calculateCurrentHealth } from '../lib/organismLogic';
import { generateOrganismDescription } from '../services/geminiService';
import { cn } from '../lib/utils';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function Dashboard() {
  const { publicKey, connected } = useWallet();
  const [organism, setOrganism] = useState<Organism | null>(null);
  const [description, setDescription] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!connected || !publicKey) {
      setOrganism(null);
      return;
    }

    setLoading(true);
    // Simulate fetching organism from wallet
    const timer = setTimeout(async () => {
      const initial = createInitialOrganism(publicKey.toBase58());
      // Mock some progress for existing users
      initial.stage = Stage.SYMBIOTE;
      initial.survivalDays = 45;
      initial.health = 87;
      initial.traits.resilience = 78;
      initial.traits.virulence = 65;
      initial.traits.adaptability = 93;
      
      const currentHealth = calculateCurrentHealth(initial);
      const updated = { ...initial, health: currentHealth };
      
      setOrganism(updated);
      setLoading(false);

      // Fetch AI description
      const desc = await generateOrganismDescription(updated);
      setDescription(desc);
    }, 1000);

    return () => clearTimeout(timer);
  }, [connected, publicKey]);

  const handleCheckIn = () => {
    if (!organism) return;
    setOrganism({
      ...organism,
      health: Math.min(100, organism.health + 2),
      lastCheckin: new Date().toISOString()
    });
  };

  if (!connected) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full card-glass text-center space-y-8 py-12"
        >
          <div className="w-20 h-20 bg-accent-cyan/10 rounded-full flex items-center justify-center mx-auto">
            <Wallet className="w-10 h-10 text-accent-cyan" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-display font-bold">Wallet Required</h2>
            <p className="text-text-secondary">Connect your Solana wallet to birth and manage your symbiotic organism.</p>
          </div>
          <div className="flex justify-center wallet-adapter-custom">
            <WalletMultiButton />
          </div>
        </motion.div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="space-y-4 text-center">
          <Activity className="w-12 h-12 text-accent-cyan animate-spin mx-auto" />
          <p className="text-text-tertiary font-mono animate-pulse">SYNCHRONIZING BIOMETRIC DATA...</p>
        </div>
      </div>
    );
  }

  if (!organism) return null;

  const healthColor = organism.health > 70 ? 'text-accent-green' : organism.health > 30 ? 'text-life-warning' : 'text-life-critical';
  const healthBg = organism.health > 70 ? 'bg-accent-green' : organism.health > 30 ? 'bg-life-warning' : 'bg-life-critical';

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: 3D Viewer */}
        <div className="lg:col-span-2 card-glass relative min-h-[500px] flex flex-col">
          <div className="absolute top-6 left-6 z-10">
            <div className="flex items-center gap-3">
              <div className={cn("px-3 py-1 rounded-full text-xs font-bold tracking-widest border", 
                organism.stage === Stage.APEX ? "border-accent-gold text-accent-gold" : "border-accent-cyan text-accent-cyan"
              )}>
                {organism.stage}
              </div>
              <div className="text-xs text-text-tertiary font-mono">ID: {organism.visualSeed.slice(0, 8)}</div>
            </div>
          </div>

          <div className="flex-1">
            <Organism3D organism={organism} />
          </div>

          <div className="p-6 border-t border-white/5 bg-bg-black/20 backdrop-blur-sm">
            <p className="text-sm text-text-secondary italic leading-relaxed">
              "{description || 'Analyzing genetic markers...'}"
            </p>
          </div>
        </div>

        {/* Right: Status & Actions */}
        <div className="space-y-8">
          {/* Health Card */}
          <div className="card-glass space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-display font-bold">Vitality</h3>
              <Heart className={cn("w-5 h-5", healthColor)} />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className={cn("text-5xl font-mono font-bold", healthColor)}>{Math.round(organism.health)}</span>
                <span className="text-text-tertiary text-sm font-mono mb-1">/ 100 HP</span>
              </div>
              <div className="w-full h-3 bg-bg-dark rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${organism.health}%` }}
                  className={cn("h-full transition-all duration-500", healthBg)}
                />
              </div>
              {organism.health < 40 && (
                <div className="flex items-center gap-2 text-life-critical text-xs font-bold animate-pulse">
                  <AlertTriangle className="w-4 h-4" />
                  CRITICAL DECAY DETECTED
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
              <div className="space-y-1">
                <div className="text-[10px] text-text-tertiary uppercase tracking-widest">Survival Time</div>
                <div className="text-lg font-mono font-bold">{organism.survivalDays} Days</div>
              </div>
              <div className="space-y-1">
                <div className="text-[10px] text-text-tertiary uppercase tracking-widest">Multiplier</div>
                <div className="text-lg font-mono font-bold text-accent-cyan">1.5x</div>
              </div>
            </div>

            <button 
              onClick={handleCheckIn}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Clock className="w-5 h-5" />
              Daily Check-In
            </button>
          </div>

          {/* Traits Card */}
          <div className="card-glass space-y-6">
            <h3 className="text-lg font-display font-bold">Genetic Traits</h3>
            <div className="space-y-4">
              <TraitBar label="Resilience" value={organism.traits.resilience} color="bg-accent-cyan" />
              <TraitBar label="Virulence" value={organism.traits.virulence} color="bg-accent-red" />
              <TraitBar label="Metabolism" value={organism.traits.metabolism} color="bg-accent-purple" />
              <TraitBar label="Adaptability" value={organism.traits.adaptability} color="bg-accent-gold" />
              <TraitBar label="Regeneration" value={organism.traits.regeneration} color="bg-accent-green" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Mutations & History */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card-glass space-y-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent-gold" />
            <h3 className="text-lg font-display font-bold">Active Mutations</h3>
          </div>
          {organism.mutations.length > 0 ? (
            <div className="space-y-4">
              {organism.mutations.map((m) => (
                <div key={m.id} className="p-4 rounded-xl bg-bg-dark border border-white/5 flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent-gold/10 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-accent-gold" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-accent-gold uppercase tracking-wider">{m.name}</div>
                    <p className="text-xs text-text-tertiary leading-relaxed">{m.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-8 text-center text-text-tertiary text-sm italic">
              No mutations detected in current genetic sequence.
            </div>
          )}
        </div>

        <div className="card-glass space-y-6">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent-cyan" />
            <h3 className="text-lg font-display font-bold">Recent Activity</h3>
          </div>
          <div className="space-y-4">
            <ActivityItem icon={Clock} text="Daily check-in completed" time="2 hours ago" />
            <ActivityItem icon={Zap} text="Successfully infected 0x9c...2e1a" time="1 day ago" />
            <ActivityItem icon={TrendingUp} text="Evolved to SYMBIOTE stage" time="15 days ago" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TraitBar({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold">
        <span className="text-text-secondary">{label}</span>
        <span className="text-text-primary font-mono">{value}</span>
      </div>
      <div className="w-full h-1.5 bg-bg-dark rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          className={cn("h-full", color)}
        />
      </div>
    </div>
  );
}

function ActivityItem({ icon: Icon, text, time }: { icon: any, text: string, time: string }) {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors">
      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
        <Icon className="w-4 h-4 text-text-tertiary" />
      </div>
      <div className="flex-1">
        <div className="text-sm text-text-secondary">{text}</div>
        <div className="text-[10px] text-text-tertiary uppercase tracking-widest">{time}</div>
      </div>
    </div>
  );
}
