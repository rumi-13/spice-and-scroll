import { FiTrash2, FiPlus, FiMinus, FiShoppingCart } from "react-icons/fi";
import { FaTrashAlt } from "react-icons/fa";
import useCartStore from "../store/cartStore";
import { NavLink } from "react-router-dom";
const Cart = () => {
  const cart = useCartStore((state) => state.cart);
  const clearCart = useCartStore((state) => state.clearCart);
  const increment = useCartStore((state) => state.increment);
  const decrement = useCartStore((state) => state.decrement);
  const removeItem = useCartStore((state) => state.removeItem);
  const subTotal = useCartStore((state) => state.subTotal);

  // If Cart is Empty : Show Cart is empty
  if (cart.length === 0) {
    return (
      <div className="w-full min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800">
        <div className="px-4 py-16 sm:px-6 md:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <FiShoppingCart className="text-4xl text-orange-500 mx-auto mb-4" />
            <h2 className="font-sans text-2xl font-bold text-white mb-4">
              Your Cart
            </h2>
            <p className="font-sans text-white/80 mb-6">Your cart is empty</p>
            <NavLink
              to="/menu"
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg transition-colors duration-300"
            >
              Browse Menu
            </NavLink>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-red-950 via-red-900 to-red-800">
      <div className="px-4 py-16 sm:px-6 md:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Simple Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="font-sans text-2xl sm:text-3xl font-bold text-white">
              Your Cart
            </h2>
            <button
              className="flex items-center space-x-1 text-white hover:text-base text-sm"
              onClick={clearCart}
            >
              <FaTrashAlt className="w-4 h-4" />
              <span>Clear All</span>
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            {/* Cart Items */}
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  {/* Item Info */}
                  <div className="flex-1">
                    <h4 className="font-sans font-semibold text-slate-950 mb-1">
                      {item.title}
                    </h4>
                    <p className="font-sans text-sm text-gray-600">
                      ${item.price.toFixed(2)}
                    </p>
                    <p className="font-sans text-sm text-slate-800">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  {/* Quantity +/- */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        className="p-2 hover:bg-gray-100"
                        onClick={() => decrement(item)}
                      >
                        <FiMinus className="w-4 h-4" />
                      </button>
                      <span className="px-3 py-2 text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        className="p-2 hover:bg-gray-100"
                        onClick={() => increment(item)}
                      >
                        <FiPlus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      className="p-2 text-red-500 hover:text-red-700"
                      onClick={() => removeItem(item)}
                    >
                      <FiTrash2 className="w-4 h-4" />
                    </button>

                    <div className="text-right min-w-[4rem]">
                      <p className="font-sans font-semibold text-gray-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Price */}
            <div className="border-t pt-4">
              <div className="space-y-2 mb-4">
                <div className="flex justify-between font-sans text-gray-600">
                  <span>Subtotal:</span>
                  <span>${subTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-sans text-gray-600">
                  <span>Tax (8%):</span>
                  <span>${(subTotal * 0.08).toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-sans text-lg font-bold border-t pt-2">
                  <span>Total:</span>
                  <span>${(subTotal + subTotal * 0.08).toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-sans font-medium transition-colors duration-300">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
