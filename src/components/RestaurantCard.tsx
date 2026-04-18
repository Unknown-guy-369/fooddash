import { Star, Clock, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Restaurant } from '../store/useAppStore'

interface RestaurantCardProps {
  restaurant: Restaurant
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className="bg-[#1A1A1A] rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform"
    >
      <div className="relative">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-40 object-cover"
        />
        {restaurant.promo && (
          <div className="absolute bottom-2 left-2 bg-[#FF5722] px-2 py-1 rounded-md flex items-center gap-1">
            <Tag className="w-3 h-3" />
            <span className="text-xs font-semibold">{restaurant.promo}</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-base mb-1 truncate">{restaurant.name}</h3>
        <p className="text-sm text-[#B0B0B0] mb-2 truncate">
          {restaurant.cuisine.join(' • ')}
        </p>
        <div className="flex items-center gap-3 text-sm">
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
    </Link>
  )
}