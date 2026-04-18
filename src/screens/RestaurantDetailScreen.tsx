import { useParams, Link } from 'react-router-dom'
import { Star, Clock, Minus, Plus, ShoppingCart, ArrowLeft } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

export function RestaurantDetailScreen() {
  const { id } = useParams()
  const { restaurants, addToCart, cart } = useAppStore()
  const restaurant = restaurants.find(r => r.id === id)
  
  if (!restaurant) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center">
        <p className="text-[#B0B0B0]">Restaurant not found</p>
      </div>
    )
  }
  
  const cartItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  
  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-24">
      {/* Hero Image */}
      <div className="relative">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-56 object-cover"
        />
        <Link
          to="/"
          className="absolute top-4 left-4 p-2 bg-black/50 rounded-full"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        {restaurant.promo && (
          <div className="absolute bottom-4 left-4 bg-[#FF5722] px-3 py-1 rounded-md">
            <span className="text-sm font-semibold">{restaurant.promo}</span>
          </div>
        )}
      </div>
      
      {/* Restaurant Info */}
      <div className="px-4 py-4 border-b border-[#2A2A2A]">
        <h1 className="text-xl font-bold mb-2">{restaurant.name}</h1>
        <p className="text-[#B0B0B0] text-sm mb-3">
          {restaurant.cuisine.join(' • ')}
        </p>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1 bg-[#2A2A2A] px-2 py-1 rounded">
            <Star className="w-4 h-4 text-[#FFC107]" fill="#FFC107" />
            <span className="font-semibold">{restaurant.rating}</span>
          </div>
          <div className="flex items-center gap-1 text-[#B0B0B0]">
            <Clock className="w-4 h-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <span className="text-[#B0B0B0]">₹{restaurant.deliveryFee} delivery</span>
        </div>
      </div>
      
      {/* Menu */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-semibold mb-4">🍽️ Menu</h2>
        <div className="space-y-4">
          {restaurant.menu.map(item => {
            const cartItem = cart.find(c => c.id === item.id)
            const quantity = cartItem?.quantity || 0
            
            return (
              <div key={item.id} className="bg-[#1A1A1A] rounded-xl p-3 flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-sm mb-1">{item.name}</h3>
                  <p className="text-xs text-[#B0B0B0] mb-2 line-clamp-2">{item.description}</p>
                  <p className="text-sm font-semibold text-[#FF5722]">₹{item.price}</p>
                </div>
                <div className="flex flex-col items-end justify-between">
                  {quantity === 0 ? (
                    <button
                      onClick={() => addToCart(item)}
                      className="px-4 py-2 bg-[#FF5722] rounded-lg text-xs font-semibold hover:bg-[#E64A19] transition"
                    >
                      ADD
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 bg-[#FF5722] rounded-lg px-2 py-1">
                      <button className="p-1 hover:bg-[#E64A19] rounded transition">
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-semibold w-6 text-center">{quantity}</span>
                      <button className="p-1 hover:bg-[#E64A19] rounded transition">
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Floating Cart Button */}
      {cartItems > 0 && (
        <Link
          to="/cart"
          className="fixed bottom-24 left-4 right-4 bg-[#FF5722] text-white py-4 rounded-xl font-semibold flex items-center justify-between px-6 shadow-lg"
        >
          <span>{cartItems} item{cartItems > 1 ? 's' : ''}</span>
          <span className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" />
            VIEW CART
          </span>
        </Link>
      )}
    </div>
  )
}