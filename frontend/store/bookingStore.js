import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  service: null,
  date: '',
  timeSlot: '',
  address: null,
  paymentMethod: 'cash',
  setService: (service) => set({ service }),
  setSlot: ({ date, timeSlot }) => set({ date, timeSlot }),
  setAddress: (address) => set({ address }),
  setPaymentMethod: (paymentMethod) => set({ paymentMethod }),
  reset: () =>
    set({ service: null, date: '', timeSlot: '', address: null, paymentMethod: 'cash' }),
}));
