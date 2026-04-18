import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MapPin } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { RestaurantCard } from '../components/RestaurantCard'

const categories = [
  { id: 'biryani', name: 'Biryani', emoji: '🍚' },
  { id: 'pizza', name: 'Pizza', emoji: '🍕' },
  { id: 'burger', name: 'Burgers', emoji: '🍔' },
  { id: 'tandoori', name: 'Tandoori', emoji: '🍗' },
  { id: 'chinese', name: 'Chinese', emoji: '🥡' },
  { id: 'desserts', name: 'Desserts', emoji: '🍰' },
  { id: 'north-indian', name: 'North Indian', emoji: '🫓' },
  { id: 'south-indian', name: 'South Indian', emoji: '🫔' },
]

export function HomeScreen() {
  const navigate = useNavigate()
  const { restaurants, location, selectedCategory, setSelectedCategory } = useAppStore()
  const [searchQuery] = useState('')
  
  const filteredRestaurants = restaurants.filter(r => {
    const matchesCategory = !selectedCategory || r.cuisine.some(c => 
      c.toLowerCase().includes(selectedCategory.toLowerCase())
    )
    const matchesSearch = !searchQuery || 
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.cuisine.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })
  
  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <div className="bg-[#1A1A1A] px-4 pt-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#FF5722]" />
            <span className="text-sm text-[#B0B0B0]">{location}</span>
          </div>
        </div>
        
        {/* Search Bar */}
        <div
          onClick={() => navigate('/search')}
          className="flex items-center gap-3 bg-[#2A2A2A] rounded-xl px-4 py-3 cursor-pointer"
        >
          <Search className="w-5 h-5 text-[#B0B0B0]" />
          <span className="text-[#B0B0B0] text-sm">Search for restaurants or cuisines...</span>
        </div>
      </div>
      
      {/* Categories */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-[#FF5722] text-white'
                  : 'bg-[#1A1A1A] text-[#B0B0B0]'
              }`}
            >
              <span>{cat.emoji}</span>
              <span className="text-sm font-medium">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
      
      {/* Restaurant Grid */}
      <div className="px-4 pb-24">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">
            {selectedCategory ? `${categories.find(c => c.id === selectedCategory)?.emoji} ${categories.find(c => c.id === selectedCategory)?.name}` : '🍽️ All Restaurants'} 
          </h2>
          <span className="text-sm text-[#B0B0B0]">{filteredRestaurants.length} places</span>
        </div>
        
        <div className="grid grid-cols-1 gap-4">
          {filteredRestaurants.map(restaurant => (
            <RestaurantCard key={restaurant.id} restaurant={restaurant} />
          ))}
        </div>
        
        {filteredRestaurants.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[#B0B0B0]">No restaurants found</p>
          </div>
        )}
      </div>
    </div>
  )
}