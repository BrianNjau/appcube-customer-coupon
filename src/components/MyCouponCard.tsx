import { MyCouponCardProps } from '@/types/couponCenter'
import React from 'react'

const MyCouponCard: React.FC<MyCouponCardProps> = ({ coupon, onUseClick, onDetailsClick }) => {
  const isDiscountCoupon = coupon.type === 'discount'
  const isUsable = coupon.status === 'available'
  const isExpired = coupon.status === 'expired'
  const isUsed = coupon.status === 'used'

  return (
    <div className="bg-white rounded-lg mb-4 shadow-sm border border-gray-100 relative overflow-hidden">
      {/* Green left border */}
      <div className={`${isUsable ? 'absolute left-0 top-0 bottom-0 w-1 bg-green-500' : 'absolute left-0 top-0 bottom-0 w-1 bg-gray-300'}`}></div>

      <div className="p-3 px-4 pl-4 mr-1">
        <div className="flex justify-between items-start">
          <div className={`${isUsable ? 'flex-1 bg-green-50 p-2 rounded-sm' : 'flex-1 bg-gray-100 p-2 rounded-sm'}`}>
            <h3 className={`${isUsable ? 'text-lg font-semibold text-gray-900' : 'text-gray-400 text-lg font-semibold '}`}>{coupon.title}</h3>
            <p className={`${isUsable ? 'text-gray-600 text-sm mb-3 leading-relaxed' : 'text-gray-400 text-sm mb-3 leading-relaxed'}`}>{coupon.description}</p>
            <p className={`${isUsable ? 'text-xs text-gray-400' : 'text-xs text-gray-300'}`}>Validity Period: {coupon.validityPeriod}</p>
          </div>
          <div className="ml-6 text-center">
            {isDiscountCoupon ? (
              <>
                <div className={`${isUsable ? 'text-3xl font-bold text-green-500' : 'text-3xl font-bold text-gray-400'}`}>{coupon.value}</div>
                <div className={`${isUsable ? 'text-md text-green-500 mt-1' : 'text-md text-gray-400 mt-1'}`}>discount</div>
              </>
            ) : (
              <>
                <div className={`${isUsable ? 'text-md text-green-500' : 'text-md text-gray-400'}`}>KSH.</div>
                <div className={`${isUsable ? 'text-2xl font-bold text-green-500' : 'text-2xl font-bold text-gray-400'}`}>{coupon.displayValue}</div>
              </>
            )}
            {isExpired ? (
              <div className="absolute top-22 right--2 w-20 h-20 flex items-center justify-center">
                <div className="w-full h-full rounded-full border-2 border-gray-300 border-dashed flex items-center justify-center bg-gray-50">
                  <span className="text-gray-400 text-xs font-medium transform -rotate-12">EXPIRED</span>
                </div>
              </div>
            ) : (
              <div className="flex flex float-right mt-3">
                <button onClick={() => onUseClick(coupon)} disabled={!isUsable} className={`px-8 py-3 rounded-full font-medium text-sm transition-colors duration-200 ${isUsable ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}>
                  USE
                </button>
              </div>
            )}
          </div>
        </div>
        {isUsed && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <button onClick={() => onDetailsClick?.(coupon)} className="flex items-center justify-between w-full text-sm text-gray-600 hover:text-gray-900 transition-colors duration-200">
              <span className="font-medium">Details</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default MyCouponCard
