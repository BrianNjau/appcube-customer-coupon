import * as React from 'react'
import { CouponCard } from './CouponCard'
import { CouponListProps } from '@/types/couponCenter'

export const CouponList: React.FC<CouponListProps> = ({ coupons, onCouponAction }) => (
  <div className="px-4 pb-24">
    {coupons.map((coupon) => (
      <CouponCard key={coupon.id} coupon={coupon} onButtonClick={onCouponAction} />
    ))}
  </div>
)
