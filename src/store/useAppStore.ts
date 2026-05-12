"use client";

import { create } from "zustand";

interface AppState {
  sidebarOpen: boolean;
  searchOpen: boolean;
  selectedYear: number;
  selectedState: string;
  toggleSidebar: () => void;
  toggleSearch: () => void;
  setYear: (year: number) => void;
  setState: (state: string) => void;
}

export const useAppStore = create<AppState>((set) => ({
  sidebarOpen: false,
  searchOpen: false,
  selectedYear: 2024,
  selectedState: "all",
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleSearch: () => set((s) => ({ searchOpen: !s.searchOpen })),
  setYear: (year) => set({ selectedYear: year }),
  setState: (state) => set({ selectedState: state }),
}));
