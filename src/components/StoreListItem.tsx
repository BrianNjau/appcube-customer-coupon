import { Store } from '@/types/couponCenter'
import * as React from 'react'

interface StoreListItemProps {
  store: Store
  alphabetIndex: string
  onClick?: (store: Store) => void
}

export const StoreListItem: React.FC<StoreListItemProps> = ({ store, alphabetIndex, onClick }) => (
  <div className="flex items-center justify-between py-3 border-b border-green-100 last:border-b-0 cursor-pointer hover:bg-green-25" onClick={() => onClick?.(store)}>
    <div className="flex items-center space-x-3 flex-1 min-w-0">
      <div className={`w-8 h-8 rounded-full ${store.backgroundColor} flex items-center justify-center flex-shrink-0`}>
        <span className="text-lg">{store.icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-900 font-medium truncate">{store.name}</p>
      </div>
    </div>
    <div className="text-gray-400 text-sm flex-shrink-0 ml-2 font-medium">{alphabetIndex}</div>
  </div>
)
