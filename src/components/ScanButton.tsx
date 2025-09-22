import { ScanButtonProps } from '@/types/couponCenter'
import { QrCode } from 'lucide-react'
import * as React from 'react'

export const ScanButton: React.FC<ScanButtonProps> = ({ onClick }) => (
  <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2">
    <button onClick={onClick} className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white px-12 py-3 rounded-full shadow-lg flex items-center space-x-2 font-medium transition-colors duration-200">
      <QrCode className="w-5 h-5" />
      <span>SCAN</span>
    </button>
  </div>
)
