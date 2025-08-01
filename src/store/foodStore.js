import { create } from "zustand";
import { persist } from "zustand/middleware";

const useFoodStore = create(
  persist(
    (set) => ({
      data: [],
      loading: false,
      error: null,

      fetchData: async () => {
        set({ loading: true, error: null });

        try {
          const response = await fetch("/chineseFood.json"); 
          const result = await response.json();
          set({ data: result.data, loading: false });
        } catch (err) {
          set({ error: err.message, loading: false });
        }
      },
    }),
    {
      name: "food-store",
    }
  )
);

export default useFoodStore;
