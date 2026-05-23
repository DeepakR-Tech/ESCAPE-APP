import { create } from 'zustand';

interface TripStore {
  selectedDestination: string | null;
  setDestination: (dest: string | null) => void;
  recentSearches: string[];
  addSearch: (search: string) => void;
}

export const useTripStore = create<TripStore>((set) => ({
  selectedDestination: null,
  setDestination: (dest) => set({ selectedDestination: dest }),
  recentSearches: [],
  addSearch: (search) => set((state) => ({
    recentSearches: [search, ...state.recentSearches.filter(s => s !== search)].slice(0, 5)
  })),
}));
