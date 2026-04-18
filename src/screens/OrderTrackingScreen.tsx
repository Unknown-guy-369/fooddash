import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Clock, Bike, Home, ArrowLeft } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

export function OrderTrackingScreen() {
  const { currentOrder } = useAppStore()
  const [statusStep, setStatusStep] = useState(0)
  
  useEffect(() => {
    if (currentOrder) {
      const stages = ['confirmed', 'preparing', 'out-for-delivery', 'delivered']
      const currentIndex = stages.indexOf(currentOrder.status)
      setStatusStep(currentIndex >= 0 ? currentIndex : 0)
    }
  }, [currentOrder])
  
  if (!currentOrder) {
    return (
      <div className="min-h-screen bg-[#0F0F0F] flex flex-col items-center justify-center px-4">
        <Clock className="w-20 h-20 text-[#2A2A2A] mb-4" />
        <h2 className="text-xl font-semibold mb-2">No active orders</h2>
        <p className="text-[#B0B0B0] text-center mb-6">
          Place an order to track it here!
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
  
  const stages = [
    { icon: CheckCircle2, label: 'Confirmed', status: 'confirmed' },
    { icon: Clock, label: 'Preparing', status: 'preparing' },
    { icon: Bike, label: 'Out for Delivery', status: 'out-for-delivery' },
    { icon: Home, label: 'Delivered', status: 'delivered' },
  ]
  
  return (
    <div className="min-h-screen bg-[#0F0F0F]">
      {/* Header */}
      <div className="bg-[#1A1A1A] px-4 py-4 sticky top-0 z-10 flex items-center gap-3">
        <Link to="/" className="p-2 hover:bg-[#2A2A2A] rounded-full transition">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-lg font-semibold">Track Order</h1>
      </div>
      
      {/* Order ID */}
      <div className="px-4 py-4">
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <p className="text-sm text-[#B0B0B0] mb-1">Order ID</p>
          <p className="text-lg font-semibold">{currentOrder.id}</p>
        </div>
      </div>
      
      {/* Progress Steps */}
      <div className="px-4 py-4">
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          {stages.map((stage, index) => {
            const Icon = stage.icon
            const isCompleted = index <= statusStep
            const isCurrent = index === statusStep
            
            return (
              <div key={stage.status} className="flex items-center gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-[#4CAF50]' : 'bg-[#2A2A2A]'
                  }`}>
                    <Icon className={`w-5 h-5 ${isCompleted ? 'text-white' : 'text-[#B0B0B0]'}`} />
                  </div>
                  {index < stages.length - 1 && (
                    <div className={`w-0.5 h-8 ${index < statusStep ? 'bg-[#4CAF50]' : 'bg-[#2A2A2A]'}`} />
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <p className={`font-semibold ${isCompleted ? 'text-white' : 'text-[#B0B0B0]'}`}>
                    {stage.label}
                  </p>
                  {isCurrent && (
                    <p className="text-sm text-[#B0B0B0]">
                      Estimated: {currentOrder.estimatedTime}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      
      {/* Order Items */}
      <div className="px-4 py-4">
        <h2 className="text-lg font-semibold mb-4">Order Items</h2>
        <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-3">
          {currentOrder.items.map(item => (
            <div key={item.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 object-cover rounded-lg"
                />
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-[#B0B0B0]">x{item.quantity}</p>
                </div>
              </div>
              <p className="font-semibold">₹{item.price * item.quantity}</p>
            </div>
          ))}
          <div className="border-t border-[#2A2A2A] pt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-[#FF5722]">₹{currentOrder.total}</span>
          </div>
        </div>
      </div>
    </div>
  )
}