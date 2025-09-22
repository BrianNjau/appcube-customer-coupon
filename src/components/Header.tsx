import * as React from 'react'
import { MoveLeft } from 'lucide-react'
import { HeaderProps } from '@/types/couponCenter'

export const Header: React.FC<HeaderProps> = ({ title, onBackClick, showActions = false }) => (
  <div className="flex items-center justify-between px-4 py-3 mb-4">
    {showActions ? (
      <div className="flex ">
        <button>
          {' '}
          <MoveLeft className=" w-6 h-6 text-gray-600 cursor-pointer hover:text-gray-900" onClick={onBackClick} />
        </button>
        <h1 className="text-xl font-semibold text-gray-900 pl-3">{title}</h1>
      </div>
    ) : (
      <h1 className="text-xl font-semibold text-gray-900 pl-3">{title}</h1>
    )}
  </div>
)
