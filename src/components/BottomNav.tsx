import { Home, Search, ShoppingBag, User } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'

export function BottomNav() {
  const location = useLocation()
  const { cart } = useAppStore()
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/cart', icon: ShoppingBag, label: 'Cart', badge: cartCount },
    { path: '/profile', icon: User, label: 'Account' },
  ]
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#1A1A1A] border-t border-[#2A2A2A] px-4 py-2 safe-area-pb">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, label, badge }) => {
          const isActive = location.pathname === path
          return (
            <Link
              key={path}
              to={path}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                isActive ? 'text-[#FF5722]' : 'text-[#B0B0B0]'
              }`}
            >
              <div className="relative">
                <Icon className="w-6 h-6" />
                {badge != null && badge > 0 && (
                  <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#FF5722] rounded-full text-[10px] flex items-center justify-center font-semibold">
                    {badge}
                  </span>
                )}
              </div>
              <span className="text-xs font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}