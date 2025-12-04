import { create } from "zustand";

interface User {
  name: string;
  email: string;
  avatar: string;
}

interface AuthStore {
  user: User | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  loadUser: () => void;   // <-- ADD THIS
}

export const useAuth = create<AuthStore>((set) => ({
  user: null,

  login: (email: string, name?: string) => {
    const seed = Date.now() + email;
    const avatar = `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;

    const userData = {
      name: name || email.split("@")[0],
      email,
      avatar,
    };

    set({ user: userData });
    localStorage.setItem("globalhands_user", JSON.stringify(userData));
  },

  logout: () => {
    set({ user: null });
    localStorage.removeItem("globalhands_user");
  },

  loadUserFromServer: async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();

      if (data.authenticated) {
        set({ user: data.user });
      } else {
        set({ user: null });
      }
    } catch (error) {
      console.error("Auto-loading user failed:", error);
      set({ user: null });
    }
  },
  // 🔥 This loads user on page refresh or reload
  loadUser: () => {
    const saved = localStorage.getItem("globalhands_user");
    if (saved) {
      set({ user: JSON.parse(saved) });
    }
  },
}));
