import { BottomNavigationProps, NavigationItem } from '@/types/couponCenter'
import { Tag, TicketsIcon, TicketSlash } from 'lucide-react'
import * as React from 'react'

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ activePage, onNavigate }) => {
  const navigationItems: NavigationItem[] = [
    {
      id: '/',
      icon: TicketsIcon,
      label: 'Coupon Center',
      isActive: activePage === '/',
    },
    {
      id: '/my-coupon',
      icon: TicketSlash,
      label: 'My Coupon',
      isActive: activePage === '/my-coupon',
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
      <div className="flex justify-around py-3">
        {navigationItems.map((item) => {
          const IconComponent = item.icon
          return (
            <button key={item.id} onClick={() => onNavigate(item.id)} className="flex flex-col items-center space-y-1 transition-colors duration-200">
              <IconComponent className={`w-6 h-6 ${item.isActive ? 'text-green-500' : 'text-gray-400 hover:text-gray-600'}`} />
              <span className={`text-xs ${item.isActive ? 'text-green-500 font-medium' : 'text-gray-400'}`}>{item.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
