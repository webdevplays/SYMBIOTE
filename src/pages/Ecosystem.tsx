import React from 'react';
import { motion } from 'motion/react';
import { Activity, Users, Zap, Skull, TrendingUp, Globe } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Ecosystem() {
  const stats = [
    { label: 'Organisms Alive', value: '1,247', change: '+32 today', icon: Users, color: 'text-accent-cyan' },
    { label: 'Average Health', value: '67.3%', change: '±0 today', icon: Activity, color: 'text-accent-green' },
    { label: 'Active Mutations', value: '145', change: '+12 today', icon: Zap, color: 'text-accent-gold' },
    { label: 'Total Infections', value: '4,329', change: '+89 today', icon: Globe, color: 'text-accent-purple' },
    { label: 'Recent Deaths', value: '67', change: '-8 today', icon: Skull, color: 'text-life-critical' },
    { label: 'Apex Predators', value: '25', change: '+2 today', icon: TrendingUp, color: 'text-accent-gold' },
  ];

  const stages = [
    { name: 'SPORE', count: 561, percent: 45, color: 'bg-stage-spore' },
    { name: 'PARASITE', count: 437, percent: 35, color: 'bg-stage-parasite' },
    { name: 'SYMBIOTE', count: 224, percent: 18, color: 'bg-stage-symbiote' },
    { name: 'APEX', count: 25, percent: 2, color: 'bg-stage-apex' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <div className="space-y-4">
        <h1 className="text-4xl font-display font-bold">Global Ecosystem</h1>
        <p className="text-text-secondary max-w-2xl">Real-time biometrics of the Symbiote Protocol population.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card-glass space-y-4"
          >
            <div className="flex justify-between items-center">
              <stat.icon className={cn("w-6 h-6", stat.color)} />
              <span className={cn("text-[10px] font-bold px-2 py-1 rounded bg-white/5", 
                stat.change.includes('+') ? "text-accent-green" : stat.change.includes('-') ? "text-life-critical" : "text-text-tertiary"
              )}>
                {stat.change}
              </span>
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-mono font-bold">{stat.value}</div>
              <div className="text-xs text-text-tertiary uppercase tracking-widest">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Stage Distribution */}
        <div className="card-glass space-y-8">
          <h3 className="text-xl font-display font-bold">Stage Distribution</h3>
          <div className="space-y-6">
            {stages.map((stage) => (
              <div key={stage.name} className="space-y-2">
                <div className="flex justify-between items-end text-sm">
                  <span className="font-mono font-bold text-text-secondary">{stage.name}</span>
                  <span className="text-text-tertiary">{stage.count} ({stage.percent}%)</span>
                </div>
                <div className="w-full h-2 bg-bg-dark rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stage.percent}%` }}
                    className={cn("h-full", stage.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="card-glass space-y-8">
          <h3 className="text-xl font-display font-bold">Recent Events</h3>
          <div className="space-y-4">
            <EventItem type="plague" title="Plague Event" desc="All organisms lost 10 health" time="2 hours ago" />
            <EventItem type="mutation" title="Rare Mutation" desc="0x7a...b3f2 evolved APEX PREDATOR" time="4 hours ago" />
            <EventItem type="evolution" title="First APEX Today" desc="0x9c...2e1a reached APEX stage" time="6 hours ago" />
            <EventItem type="abundance" title="Resource Abundance" desc="Global metabolism +5%" time="12 hours ago" />
          </div>
        </div>
      </div>
    </div>
  );
}

function EventItem({ type, title, desc, time }: { type: string, title: string, desc: string, time: string }) {
  const icons: any = {
    plague: { icon: Skull, color: 'text-life-critical', bg: 'bg-life-critical/10' },
    mutation: { icon: Zap, color: 'text-accent-gold', bg: 'bg-accent-gold/10' },
    evolution: { icon: TrendingUp, color: 'text-accent-cyan', bg: 'bg-accent-cyan/10' },
    abundance: { icon: Activity, color: 'text-accent-green', bg: 'bg-accent-green/10' },
  };

  const { icon: Icon, color, bg } = icons[type];

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", bg)}>
        <Icon className={cn("w-5 h-5", color)} />
      </div>
      <div className="flex-1">
        <div className="text-sm font-bold text-text-primary">{title}</div>
        <div className="text-xs text-text-tertiary">{desc}</div>
      </div>
      <div className="text-[10px] text-text-tertiary uppercase tracking-widest">{time}</div>
    </div>
  );
}
