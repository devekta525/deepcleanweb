import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useLocationStore = create(
  persist(
    (set) => ({
      pincode: '',
      hub: null,
      serviceable: null, // null = unknown, true/false = known
      setLocation: ({ pincode, hub, serviceable }) =>
        set({ pincode, hub, serviceable }),
      clear: () => set({ pincode: '', hub: null, serviceable: null }),
    }),
    { name: 'dc-location' }
  )
);
