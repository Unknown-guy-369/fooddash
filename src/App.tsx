import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { BottomNav } from './components/BottomNav'
import { HomeScreen } from './screens/HomeScreen'
import { SearchScreen } from './screens/SearchScreen'
import { RestaurantDetailScreen } from './screens/RestaurantDetailScreen'
import { CartScreen } from './screens/CartScreen'
import { OrderTrackingScreen } from './screens/OrderTrackingScreen'
import { ProfileScreen } from './screens/ProfileScreen'

function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#0F0F0F] min-h-screen text-white">
        <Routes>
          <Route path="/" element={<><Navbar /><HomeScreen /><BottomNav /></>} />
          <Route path="/search" element={<><Navbar /><SearchScreen /><BottomNav /></>} />
          <Route path="/restaurant/:id" element={<RestaurantDetailScreen />} />
          <Route path="/cart" element={<CartScreen />} />
          <Route path="/order" element={<OrderTrackingScreen />} />
          <Route path="/profile" element={<><Navbar /><ProfileScreen /><BottomNav /></>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App