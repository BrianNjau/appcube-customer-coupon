import { CouponCardProps } from '@/types/couponCenter'
import React from 'react'

export const CouponCard: React.FC<CouponCardProps> = ({ coupon, onButtonClick }) => {
  const isDiscountCoupon = coupon.type === 'discount'

  return (
    <div className="bg-white rounded-lg mb-4 shadow-sm border border-gray-100 relative overflow-hidden">
      {/* Green left border */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>

      <div className="p-3 px-8 pl-4 mr-1">
        <div className="flex justify-between items-start ">
          <div className="flex-1 bg-green-50 p-2 rounded-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">{coupon.title}</h3>
            <p className="text-gray-600 text-sm mb-3 leading-relaxed">{coupon.description}</p>
            <p className="text-xs text-gray-400">Validity Period: {coupon.validityPeriod}</p>
          </div>
          <div className="ml-6 text-center">
            {isDiscountCoupon ? (
              <>
                <div className="text-3xl font-bold text-green-500">{coupon.displayValue}</div>
                <div className="text-md text-green-500 mt-1">discount</div>
              </>
            ) : (
              <>
                <div className="text-sm text-green-500">KSH.</div>
                <div className="text-3xl font-bold text-green-500">{coupon.displayValue}</div>
              </>
            )}
            <div className="flex float-right mt-3">
              <button onClick={() => onButtonClick(coupon)} className={`px-6 py-3 rounded-full font-medium text-sm transition-colors duration-200 ${coupon.buttonVariant === 'primary' ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-green-100 hover:bg-green-200 text-green-700'}`}>
                {coupon.buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
