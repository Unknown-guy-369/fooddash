import { Link } from 'react-router-dom'
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

export function CartScreen() {
  const { cart, updateQuantity, removeFromCart, placeOrder } = useAppStore()
  
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const deliveryFee = 40
  const total = subtotal + deliveryFee
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center px-4">
        <ShoppingBag className="w-20 h-20 text-[#2A2A2A] mb-4" />
        <h2 className="text-xl font-semibold mb-2">Your cart is empty</h2>
        <p className="text-[#B0B0B0] text-center mb-6">
          Add some delicious items from restaurants to get started!
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-[#FF5722] rounded-xl font-semibold hover:bg-[#E64A19] transition"
        >
          Browse Restaurants
        </Link>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-32">
      {/* Header */}
      <div className="bg-[#1A1A1A] px-4 py-4 sticky top-0 z-10 flex items-center gap-3">
        <Link to="/" className="p-2 hover:bg-[#2A2A2A] rounded-full transition">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-lg font-semibold">Your Cart</h1>
      </div>
      
      {/* Cart Items */}
      <div className="px-4 py-4 space-y-4">
        {cart.map(item => (
          <div key={item.id} className="bg-[#1A1A1A] rounded-xl p-3 flex gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
              <p className="text-xs text-[#B0B0B0]">₹{item.price}</p>
            </div>
            <div className="flex flex-col items-end justify-between">
              <button
                onClick={() => removeFromCart(item.id)}
                className="p-1 text-[#F44336] hover:bg-[#2A2A2A] rounded transition"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 bg-[#2A2A2A] rounded-lg px-2 py-1">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 hover:bg-[#3A3A3A] rounded transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="font-semibold w-6 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-[#3A3A3A] rounded transition"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Bill Summary */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-semibold mb-4">Bill Summary</h2>
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-[#B0B0B0]">Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#B0B0B0]">Delivery Fee</span>
            <span>₹{deliveryFee}</span>
          </div>
          <div className="border-t border-[#2A2A2A] pt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-[#FF5722]">₹{total}</span>
          </div>
        </div>
      </div>
      
      {/* Fixed Checkout Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#1A1A1A] border-t border-[#2A2A2A] p-4">
        <div className="max-w-lg mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-semibold">Total: ₹{total}</span>
          </div>
          <button
            onClick={placeOrder}
            className="w-full py-4 bg-[#FF5722] rounded-xl font-semibold text-white hover:bg-[#E64A19] transition"
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  )
}