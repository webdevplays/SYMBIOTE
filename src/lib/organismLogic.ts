import { Organism, Stage, Traits, Mutation } from '../types';

export const INITIAL_TRAITS: Traits = {
  resilience: 50,
  virulence: 50,
  metabolism: 50,
  adaptability: 50,
  regeneration: 50,
};

export const MUTATIONS_POOL: Mutation[] = [
  {
    id: 'regen',
    name: 'Regenerator',
    type: 'REGENERATOR',
    rarity: 'rare',
    description: 'Slowly restores health over time.',
    statModifiers: { regeneration: 20 },
  },
  {
    id: 'apex_pred',
    name: 'Apex Predator',
    type: 'APEX_PREDATOR',
    rarity: 'legendary',
    description: 'Massive boost to all traits.',
    statModifiers: { resilience: 30, virulence: 30, metabolism: 30, adaptability: 30, regeneration: 30 },
  },
  {
    id: 'parasitic',
    name: 'Parasitic',
    type: 'PARASITIC',
    rarity: 'common',
    description: 'Increases virulence but slightly reduces resilience.',
    statModifiers: { virulence: 15, resilience: -5 },
  },
  {
    id: 'phoenix',
    name: 'Phoenix Core',
    type: 'PHOENIX',
    rarity: 'legendary',
    description: 'Prevents death once and restores 50% health.',
    statModifiers: { resilience: 20, regeneration: 20 },
  },
  {
    id: 'void_eye',
    name: 'Void Eye',
    type: 'VOID_EYE',
    rarity: 'rare',
    description: 'Increases adaptability and virulence.',
    statModifiers: { adaptability: 25, virulence: 10 },
  },
  {
    id: 'chitin',
    name: 'Chitinous Shell',
    type: 'CHITIN',
    rarity: 'common',
    description: 'Increases resilience significantly.',
    statModifiers: { resilience: 20 },
  },
];

export function calculateCurrentHealth(organism: Organism): number {
  const now = new Date();
  const lastCheckin = new Date(organism.lastCheckin);
  const diffMs = now.getTime() - lastCheckin.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);

  let health = organism.health;

  // Time-based decay: 5 health per 24 hours
  if (diffHours >= 24) {
    const decay = 5 * Math.floor(diffHours / 24);
    health -= decay;
  }

  // Apply regeneration trait
  const regenBonus = (organism.traits.regeneration / 100) * (diffHours / 24) * 5;
  health += regenBonus;

  // Apply resilience trait (damage reduction)
  // If health dropped, reduce the drop
  if (health < organism.health) {
    const drop = organism.health - health;
    const reduction = organism.traits.resilience / 200; // Max 50% reduction at 100 resilience
    health = organism.health - drop * (1 - reduction);
  }

  return Math.max(0, Math.min(100, health));
}

export function checkEvolution(organism: Organism): Stage {
  const survivalDays = organism.survivalDays;
  if (survivalDays >= 90) return Stage.APEX;
  if (survivalDays >= 30) return Stage.SYMBIOTE;
  if (survivalDays >= 7) return Stage.PARASITE;
  return Stage.SPORE;
}

export function rollMutation(organism: Organism): Mutation | null {
  const baseChance = 0.05; // 5% base chance
  const adaptabilityBonus = organism.traits.adaptability / 1000; // Up to +10%
  const totalChance = baseChance + adaptabilityBonus;

  if (Math.random() > totalChance) return null;

  const rarityRoll = Math.random();
  let rarity: 'common' | 'rare' | 'legendary';
  if (rarityRoll < 0.70) rarity = 'common';
  else if (rarityRoll < 0.95) rarity = 'rare';
  else rarity = 'legendary';

  const pool = MUTATIONS_POOL.filter(m => m.rarity === rarity);
  if (pool.length === 0) return null;

  return pool[Math.floor(Math.random() * pool.length)];
}

export function generateVisualSeed(): string {
  return Math.random().toString(16).slice(2);
}

export function createInitialOrganism(walletAddress: string): Organism {
  return {
    walletAddress,
    stage: Stage.SPORE,
    health: 100,
    lastCheckin: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    traits: { ...INITIAL_TRAITS },
    mutations: [],
    visualSeed: generateVisualSeed(),
    colorScheme: '#39ff14',
    totalInfections: 0,
    timesBred: 0,
    survivalDays: 0,
  };
}
