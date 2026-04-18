import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { RestaurantCard } from '../components/RestaurantCard'

const recentSearches = ['Biryani', 'Pizza', 'Burger', 'Chicken Wings']

export function SearchScreen() {
  const { restaurants } = useAppStore()
  const [searchQuery, setSearchQuery] = useState('')
  
  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.cuisine.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
  )
  
  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Search Input */}
      <div className="bg-[#1A1A1A] px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center gap-3 bg-[#2A2A2A] rounded-xl px-4 py-3">
          <Search className="w-5 h-5 text-[#B0B0B0]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for restaurants or cuisines..."
            className="flex-1 bg-transparent text-sm text-white placeholder-[#B0B0B0] outline-none"
            autoFocus
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')}>
              <X className="w-5 h-5 text-[#B0B0B0]" />
            </button>
          )}
        </div>
      </div>
      
      {/* Recent Searches */}
      {!searchQuery && (
        <div className="px-4 py-4">
          <h3 className="text-sm font-semibold text-[#B0B0B0] mb-3">Recent Searches</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map(search => (
              <button
                key={search}
                onClick={() => setSearchQuery(search)}
                className="px-4 py-2 bg-[#1A1A1A] rounded-full text-sm text-[#B0B0B0]"
              >
                {search}
              </button>
            ))}
          </div>
        </div>
      )}
      
      {/* Results */}
      <div className="px-4 pb-24">
        {searchQuery ? (
          <>
            <h2 className="text-lg font-semibold mb-4">
              {filteredRestaurants.length} results for "{searchQuery}"
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {filteredRestaurants.map(restaurant => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
            {filteredRestaurants.length === 0 && (
              <div className="text-center py-12">
                <p className="text-[#B0B0B0]">No restaurants found for "{searchQuery}"</p>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  )
}