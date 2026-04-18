import { MapPin, CreditCard, Bell, HelpCircle, LogOut, ChevronRight, User } from 'lucide-react'

export function ProfileScreen() {
  const menuItems = [
    { icon: MapPin, label: 'Saved Addresses', value: '2 addresses' },
    { icon: CreditCard, label: 'Payment Methods', value: '****4532' },
    { icon: Bell, label: 'Notifications', value: 'Enabled' },
    { icon: HelpCircle, label: 'Help & Support', value: '' },
  ]
  
  return (
    <div className="min-h-screen bg-[#0F0F0F] pb-24">
      {/* Header */}
      <div className="bg-[#1A1A1A] px-4 py-6">
        <h1 className="text-lg font-semibold">My Account</h1>
      </div>
      
      {/* Profile Card */}
      <div className="px-4 py-4">
        <div className="bg-[#1A1A1A] rounded-xl p-4 flex items-center gap-4">
          <div className="w-16 h-16 bg-[#FF5722] rounded-full flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">Abishek</h2>
            <p className="text-sm text-[#B0B0B0]">+91 98765 43210</p>
          </div>
        </div>
      </div>
      
      {/* Menu Items */}
      <div className="px-4 py-4 space-y-2">
        {menuItems.map(item => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="bg-[#1A1A1A] rounded-xl px-4 py-4 flex items-center justify-between cursor-pointer hover:bg-[#2A2A2A] transition"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-5 h-5 text-[#B0B0B0]" />
                <span>{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.value && (
                  <span className="text-sm text-[#B0B0B0]">{item.value}</span>
                )}
                <ChevronRight className="w-5 h-5 text-[#B0B0B0]" />
              </div>
            </div>
          )
        })}
      </div>
      
      {/* Logout */}
      <div className="px-4 py-4">
        <button className="w-full bg-[#1A1A1A] rounded-xl py-4 flex items-center justify-center gap-2 text-[#F44336]">
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Log Out</span>
        </button>
      </div>
    </div>
  )
}