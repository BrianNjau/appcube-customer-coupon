import React from 'react'
import MyCouponCard from './MyCouponCard'
import NoCoupon from '../assets/noCoupon.png'
import { MyCouponListProps } from '@/types/couponCenter'
const MyCouponList: React.FC<MyCouponListProps> = ({ coupons, onCouponUse }) => {
  return (
    <div className="px-4 pb-24">
      {coupons.length > 0 ? (
        coupons.map((coupon) => <MyCouponCard key={coupon.id} coupon={coupon} onUseClick={onCouponUse} />)
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <img src={NoCoupon} alt="No Coupons" className="mt-12 mx-auto my-auto mb-4 w-60 h-50" />
          </div>
          <p className="text-gray-500">No coupon found</p>
        </div>
      )}
    </div>
  )
}

export default MyCouponList
