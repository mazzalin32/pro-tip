import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type LuxuryTheme = 'beige' | 'blue' | 'pink' | 'lavender' | 'white';

interface ThemeState {
    theme: LuxuryTheme;
    setTheme: (theme: LuxuryTheme) => void;
}

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            theme: 'beige',
            setTheme: (theme) => set({ theme }),
        }),
        {
            name: 'agasaro-theme',
        }
    )
);
