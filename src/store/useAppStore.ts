import { create } from 'zustand'

export interface Restaurant {
  id: string
  name: string
  image: string
  cuisine: string[]
  rating: number
  deliveryTime: string
  deliveryFee: number
  promo?: string
  menu: MenuItem[]
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
}

export interface CartItem extends MenuItem {
  quantity: number
}

export interface Order {
  id: string
  restaurantName: string
  items: CartItem[]
  total: number
  status: 'confirmed' | 'preparing' | 'out-for-delivery' | 'delivered'
  estimatedTime: string
}

interface AppState {
  restaurants: Restaurant[]
  cart: CartItem[]
  orders: Order[]
  currentOrder: Order | null
  location: string
  selectedCategory: string | null
  
  setLocation: (loc: string) => void
  setSelectedCategory: (cat: string | null) => void
  addToCart: (item: MenuItem) => void
  removeFromCart: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  clearCart: () => void
  placeOrder: () => void
}

const sampleRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Biryani Blues',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400',
    cuisine: ['Biryani', 'North Indian'],
    rating: 4.5,
    deliveryTime: '25-30 min',
    deliveryFee: 40,
    promo: 'FREE DELIVERY',
    menu: [
      { id: '1-1', name: 'Chicken Dum Biryani', description: 'Aromatic basmati rice with tender chicken', price: 299, image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300', category: 'Biryani' },
      { id: '1-2', name: 'Mutton Biryani', description: 'Premium mutton with saffron rice', price: 399, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300', category: 'Biryani' },
      { id: '1-3', name: 'Veg Biryani', description: 'Garden fresh vegetables with spices', price: 199, image: 'https://images.unsplash.com/photo-1645177628172-a94c1f96eeef?w=300', category: 'Biryani' },
    ]
  },
  {
    id: '2',
    name: 'Pizza Hub',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400',
    cuisine: ['Pizza', 'Italian'],
    rating: 4.3,
    deliveryTime: '30-35 min',
    deliveryFee: 60,
    promo: '50% OFF',
    menu: [
      { id: '2-1', name: 'Margherita Pizza', description: 'Classic tomato, mozzarella, basil', price: 299, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300', category: 'Pizza' },
      { id: '2-2', name: 'Pepperoni Pizza', description: 'Loaded with pepperoni and cheese', price: 399, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300', category: 'Pizza' },
    ]
  },
  {
    id: '3',
    name: 'Burger Junction',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
    cuisine: ['Burgers', 'American'],
    rating: 4.6,
    deliveryTime: '20-25 min',
    deliveryFee: 30,
    menu: [
      { id: '3-1', name: 'Classic Cheeseburger', description: 'Beef patty with cheddar cheese', price: 199, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', category: 'Burgers' },
      { id: '3-2', name: 'BBQ Bacon Burger', description: 'Crispy bacon with BBQ sauce', price: 279, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=300', category: 'Burgers' },
    ]
  },
  {
    id: '4',
    name: 'Tandoori Flames',
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400',
    cuisine: ['Tandoori', 'North Indian'],
    rating: 4.7,
    deliveryTime: '35-40 min',
    deliveryFee: 50,
    promo: 'FLAT 30% OFF',
    menu: [
      { id: '4-1', name: 'Chicken Tikka', description: 'Marinated tandoori chicken pieces', price: 249, image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=300', category: 'Tandoori' },
      { id: '4-2', name: 'Paneer Tikka', description: 'Grilled cottage cheese skewers', price: 199, image: 'https://images.unsplash.com/photo-1567188040759-fb8a4dc2b7c0?w=300', category: 'Tandoori' },
    ]
  },
  {
    id: '5',
    name: 'Chinese Wok',
    image: 'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=400',
    cuisine: ['Chinese', 'Asian'],
    rating: 4.2,
    deliveryTime: '25-30 min',
    deliveryFee: 45,
    menu: [
      { id: '5-1', name: 'Hakka Noodles', description: 'Stir-fried noodles with vegetables', price: 179, image: 'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=300', category: 'Noodles' },
      { id: '5-2', name: 'Chicken Manchurian', description: 'Crispy fried chicken in spicy sauce', price: 249, image: 'https://images.unsplash.com/photo-1525755661178-e3b8e79fa02b?w=300', category: 'Mains' },
    ]
  },
  {
    id: '6',
    name: 'Dessert Haven',
    image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
    cuisine: ['Desserts', 'Bakery'],
    rating: 4.8,
    deliveryTime: '20-25 min',
    deliveryFee: 35,
    promo: 'BUY 1 GET 1 FREE',
    menu: [
      { id: '6-1', name: 'Chocolate Brownie', description: 'Rich chocolate fudge brownie', price: 149, image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300', category: 'Desserts' },
      { id: '6-2', name: 'Ice Cream Sundae', description: 'Creamy vanilla with chocolate sauce', price: 129, image: 'https://images.unsplash.com/photo-1563805042-7684e6f0d8a2?w=300', category: 'Desserts' },
    ]
  },
]

export const useAppStore = create<AppState>((set, get) => ({
  restaurants: sampleRestaurants,
  cart: [],
  orders: [],
  currentOrder: null,
  location: 'Chennai, Tamil Nadu',
  selectedCategory: null,
  
  setLocation: (loc) => set({ location: loc }),
  setSelectedCategory: (cat) => set({ selectedCategory: cat }),
  
  addToCart: (item) => set((state) => {
    const existing = state.cart.find(c => c.id === item.id)
    if (existing) {
      return {
        cart: state.cart.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c)
      }
    }
    return { cart: [...state.cart, { ...item, quantity: 1 }] }
  }),
  
  removeFromCart: (itemId) => set((state) => ({
    cart: state.cart.filter(c => c.id !== itemId)
  })),
  
  updateQuantity: (itemId, quantity) => set((state) => {
    if (quantity <= 0) {
      return { cart: state.cart.filter(c => c.id !== itemId) }
    }
    return {
      cart: state.cart.map(c => c.id === itemId ? { ...c, quantity } : c)
    }
  }),
  
  clearCart: () => set({ cart: [] }),
  
  placeOrder: () => {
    const { cart } = get()
    if (cart.length === 0) return
    
    const order: Order = {
      id: `ORD${Date.now()}`,
      restaurantName: 'FoodDash Partner',
      items: [...cart],
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'confirmed',
      estimatedTime: '35-40 min'
    }
    
    set((state) => ({
      orders: [...state.orders, order],
      currentOrder: order,
      cart: []
    }))
  }
}))