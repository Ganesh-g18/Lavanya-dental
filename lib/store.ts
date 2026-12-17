import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from './data';
import { applyTheme, getTheme, type ThemeId } from './themes';

interface State {
  view: 'home' | 'services' | 'packages';
  quickView: Product | null;
  bookedPackage: string | null;
  theme: ThemeId;
  setTheme: (t: ThemeId) => void;
  go: (v: State['view']) => void;
  setQuickView: (p: Product | null) => void;
  setBookedPackage: (id: string | null) => void;
}
export const useStore = create<State>()(
  persist(
    (set) => ({
      view: 'home', quickView: null, bookedPackage: null,
      theme: 'heritage',
      setTheme: (theme) => { set({ theme }); applyTheme(getTheme(theme)); },
      go: (v) => set({ view: v }),
      setQuickView: (p) => set({ quickView: p }),
      setBookedPackage: (id) => set({ bookedPackage: id }),
    }),
    {
      name: 'lavanya-dental-store',
      // Do not load the saved state before the first render: the server page
      // uses the default theme, so a saved theme there made React report a
      // hydration mismatch and left the theme unapplied. The page loads the
      // saved state after mount instead (app/page.tsx).
      skipHydration: true,
      partialize: (s) => ({ theme: s.theme }),
      onRehydrateStorage: () => (state) => { if (state?.theme) applyTheme(getTheme(state.theme)); },
    }
  )
);
