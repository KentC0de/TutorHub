
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { SessionCategory } from '../types/session';

type SessionState = {
  searchQuery: string;
  selectedCategory: SessionCategory | 'All';

  setSearchQuery: (query: string) => void;
  setSelectedCategory: (
    category: SessionCategory | 'All'
  ) => void;

  resetFilters: () => void;
  loadFilters: () => Promise<void>;
};

const STORAGE_KEY = 'tutorhub-session-filters';

export const useSessionStore = create<SessionState>((set, get) => ({
  searchQuery: '',
  selectedCategory: 'All',

  setSearchQuery: (query) => {
    set({ searchQuery: query });

    const category = get().selectedCategory;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        searchQuery: query,
        selectedCategory: category,
      })
    ).catch((error) => {
      console.error('Could not save search filter:', error);
    });
  },

  setSelectedCategory: (category) => {
    set({ selectedCategory: category });

    const query = get().searchQuery;

    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        searchQuery: query,
        selectedCategory: category,
      })
    ).catch((error) => {
      console.error('Could not save category filter:', error);
    });
  },

  resetFilters: () => {
    set({
      searchQuery: '',
      selectedCategory: 'All',
    });

    AsyncStorage.removeItem(STORAGE_KEY).catch((error) => {
      console.error('Could not reset filters:', error);
    });
  },

  loadFilters: async () => {
    try {
      const savedFilters = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedFilters) {
        const parsed = JSON.parse(savedFilters);

        const validCategories = [
          'All',
          'Mathematics',
          'Programming',
          'Science',
          'English',
          'Other',
        ];

        set({
          searchQuery:
            typeof parsed.searchQuery === 'string'
              ? parsed.searchQuery
              : '',
          selectedCategory: validCategories.includes(
            parsed.selectedCategory
          )
            ? parsed.selectedCategory
            : 'All',
        });
      }
    } catch (error) {
      console.error('Could not load saved filters:', error);
    }
  },
}));
