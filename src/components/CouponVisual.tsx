import React from 'react'
import { Tag, TicketsIcon, TicketSlash } from 'lucide-react'
import { CouponVisualProps } from '@/types/couponCenter'

const CouponVisual: React.FC<CouponVisualProps> = ({ coupon }) => {
  return (
    <div className="px-4 mb-6">
      <div className="relative">
        {/* Main coupon card */}

        <div className="bg-gradient-to-r from-green-400 to-green-500 rounded-2xl p-10 relative overflow-hidden ">
          {/* Decorative circles on sides */}

          <div className="absolute -left-4 top-1/2 transform -translate-y-1/2 w-9 h-8 bg-green-50 rounded-full"></div>
          <div className="absolute -right-4 top-1/2 transform -translate-y-1/2 w-9 h-8 bg-green-50 rounded-full"></div>

          {/* Coupon icon and text */}
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
              <div className="w-6 h-6  rounded-sm flex items-center justify-center">
                <span className="text-green-600 rounded-full text-xs font-bold">
                  {' '}
                  <TicketSlash />{' '}
                </span>
              </div>
            </div>
            <span className="text-white font-semibold text-2xl">Coupon</span>
          </div>

          {/* Coupon title */}
          <div className="text-white text-center ">
            <h3 className="text-xl font-semibold">{coupon.title}</h3>
          </div>

          {/* Shadow/reflection effect */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-black/10 to-transparent"></div>
        </div>

        {/* Drop shadow */}
        <div className="absolute top-2 left-2 right-2 bottom-3 bg-green-300/30 rounded-2xl -z-10"></div>
      </div>
    </div>
  )
}

export default CouponVisual
