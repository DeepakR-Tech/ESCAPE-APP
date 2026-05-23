import { create } from 'zustand';

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
  description: string;
}

export interface Reward {
  id: string;
  name: string;
  pointsRequired: number;
  unlocked: boolean;
}

interface GamificationState {
  points: number;
  badges: Badge[];
  rewards: Reward[];
  leaderboard: { id: string, name: string, points: number, avatar: string }[];
  addPoints: (amount: number) => void;
  unlockBadge: (id: string) => void;
  claimReward: (id: string) => void;
}

export const useGamificationStore = create<GamificationState>((set) => ({
  points: 1250,
  badges: [
    { id: '1', name: 'First Flight', icon: '✈️', unlocked: true, description: 'Completed your first flight booking.' },
    { id: '2', name: 'Globe Trotter', icon: '🌍', unlocked: true, description: 'Visited 5 different countries.' },
    { id: '3', name: 'Hotel Critic', icon: '🏨', unlocked: false, description: 'Leave 10 reviews for hotels you stayed in.' },
    { id: '4', name: 'Early Bird', icon: '🌅', unlocked: false, description: 'Booked a trip 3 months in advance.' },
  ],
  rewards: [
    { id: '1', name: '$10 Discount', pointsRequired: 500, unlocked: true },
    { id: '2', name: 'Free Lounge Access', pointsRequired: 2000, unlocked: false },
    { id: '3', name: '10% Cashback', pointsRequired: 5000, unlocked: false },
  ],
  leaderboard: [
    { id: '1', name: 'Alex Johnson', points: 4500, avatar: 'https://i.pravatar.cc/150?u=1' },
    { id: '2', name: 'Sarah Miller', points: 3800, avatar: 'https://i.pravatar.cc/150?u=2' },
    { id: '3', name: 'Deepak (You)', points: 1250, avatar: 'https://i.pravatar.cc/150?u=3' },
    { id: '4', name: 'James Wilson', points: 950, avatar: 'https://i.pravatar.cc/150?u=4' },
  ],
  addPoints: (amount) => set((state) => ({ points: state.points + amount })),
  unlockBadge: (id) => set((state) => ({
    badges: state.badges.map(b => b.id === id ? { ...b, unlocked: true } : b)
  })),
  claimReward: (id) => set((state) => ({
    rewards: state.rewards.map(r => r.id === id ? { ...r, unlocked: true } : r)
  })),
}));
