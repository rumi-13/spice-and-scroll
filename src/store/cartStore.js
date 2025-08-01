import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
  persist(
    (set, get) => ({
      cart: [],
      subTotal: 0,
      // Helper function to calculate subtotal based on the current cart
      calculateSubTotal: (cart) => {
        return cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
      },

      addToCart: (item) => {
        set((state) => {
          const alreadyInCart = state.cart.find((i) => i.id === item.id);
          let updatedCart;

          if (alreadyInCart) {
            updatedCart = state.cart.map((i) =>
              i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
            );
          } else {
            updatedCart = [...state.cart, { ...item, quantity: 1 }];
          }

          return {
            cart: updatedCart,
            subTotal: get().calculateSubTotal(updatedCart),
          };
        });
      },

      removeFromCart: (id) => {
        set((state) => {
          const updatedCart = state.cart.filter((item) => item.id !== id);
          return {
            cart: updatedCart,
            subTotal: get().calculateSubTotal(updatedCart),
          };
        });
      },

      clearCart: () => {
        set({ cart: [], subTotal: 0 });
      },

      increment: (item) => {
        set((state) => {
          const updatedCart = state.cart.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
          );
          return {
            cart: updatedCart,
            subTotal: get().calculateSubTotal(updatedCart),
          };
        });
      },

      decrement: (item) => {
        set((state) => {
          // If quantity is 1 or less, remove the item
          if (item.quantity <= 1) {
            const updatedCart = state.cart.filter((i) => i.id !== item.id);
            return {
              cart: updatedCart,
              subTotal: get().calculateSubTotal(updatedCart),
            };
          }

          const updatedCart = state.cart.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity - 1 } : i
          );

          return {
            cart: updatedCart,
            subTotal: get().calculateSubTotal(updatedCart),
          };
        });
      },

      removeItem: (item) => {
        set((state) => {
          const updatedCart = state.cart.filter((i) => i.id !== item.id);
          return {
            cart: updatedCart,
            subTotal: get().calculateSubTotal(updatedCart),
          };
        });
      },
    }),
    {
      name: "cart-storage",
      // Created by GPT:
      onRehydrateStorage: (state) => {
        // This function is called when the store is being rehydrated from local storage.
        // It calculates the subtotal from the persisted cart before the component renders.
        
        if (state.cart.length > 0) {
          const subTotal = state.cart.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0
          );
          state.subTotal = subTotal;
        }
      },
    }
  )
);

export default useCartStore;
