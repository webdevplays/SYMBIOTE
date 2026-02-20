export enum Stage {
  SPORE = 'SPORE',
  PARASITE = 'PARASITE',
  SYMBIOTE = 'SYMBIOTE',
  APEX = 'APEX',
}

export interface Mutation {
  id: string;
  name: string;
  type: string;
  rarity: 'common' | 'rare' | 'legendary';
  description: string;
  statModifiers: Partial<Traits>;
}

export interface Traits {
  resilience: number;
  virulence: number;
  metabolism: number;
  adaptability: number;
  regeneration: number;
}

export interface Organism {
  walletAddress: string;
  stage: Stage;
  health: number;
  lastCheckin: string; // ISO string
  createdAt: string; // ISO string
  traits: Traits;
  mutations: Mutation[];
  visualSeed: string;
  colorScheme: string;
  totalInfections: number;
  timesBred: number;
  survivalDays: number;
}

export interface EcosystemStats {
  totalOrganisms: number;
  evolvedToday: number;
  apexPredators: number;
  activeMutations: number;
  totalInfections: number;
  recentDeaths: number;
  averageHealth: number;
}
