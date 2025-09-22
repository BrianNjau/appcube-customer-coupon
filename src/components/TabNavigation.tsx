import { CouponTab, TabNavigationProps } from '@/types/couponCenter'
import React from 'react'

const TabNavigation: React.FC<TabNavigationProps> = ({ activeTab, onTabChange }) => {
  const tabs: Array<{ id: CouponTab; label: string }> = [
    { id: 'available', label: 'Available' },
    { id: 'used', label: 'Used' },
    { id: 'expired', label: 'Expired' },
  ]
  return (
    <div className="px-4 mb-6">
      <div className="flex justify-between border-b border-gray-200">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => onTabChange(tab.id)} className={`pb-3 text-lg font-medium transition-all duration-200 relative ${activeTab === tab.id ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}>
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-green-500 rounded-full"></div>}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TabNavigation
