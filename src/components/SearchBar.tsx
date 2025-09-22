import * as React from 'react'
import { Search } from 'lucide-react'
import { SearchBarProps } from '@/types/couponCenter'

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChange, placeholder = 'Enter key word of store name' }) => (
  <div className="px-4 mb-4">
    <div className="relative">
      <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
      <input type="text" placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className="w-full pl-10 pr-4 py-3 bg-white rounded-3xl border-none shadow-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-300" />
    </div>
  </div>
)
