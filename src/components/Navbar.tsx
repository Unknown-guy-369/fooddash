import { MapPin, Search, ShoppingCart, User } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'

export function Navbar() {
  const { location, cart } = useAppStore()
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  
  return (
    <nav className="sticky top-0 z-50 bg-[#1A1A1A] border-b border-[#2A2A2A] px-4 py-3">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-[#FF5722]" />
          <span className="text-sm text-[#B0B0B0]">{location}</span>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/search" className="p-2 hover:bg-[#2A2A2A] rounded-full transition">
            <Search className="w-5 h-5" />
          </Link>
          <Link to="/cart" className="p-2 hover:bg-[#2A2A2A] rounded-full transition relative">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#FF5722] rounded-full text-xs flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/profile" className="p-2 hover:bg-[#2A2A2A] rounded-full transition">
            <User className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </nav>
  )
}