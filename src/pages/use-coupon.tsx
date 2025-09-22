import CouponVisual from '@/components/CouponVisual'
import { Header } from '@/components/Header'
import UseCouponInputField from '@/components/UseCouponInputField'
import { UseCouponProps } from '@/types/couponCenter'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const UseCoupon: React.FC<UseCouponProps> = ({
  coupon = {
    id: '1',
    type: 'discount',
    title: '50% Discount Coupon',
    description: 'Spend KSH.10,000.00 and get KSH.1100.00 off',
    value: '50%',
    displayValue: '50%',
    validityPeriod: '2023/12/04 10:29',
    status: 'available',
    buttonText: 'USE',
    buttonVariant: 'primary',
    tillNumber: '0012323',
  },
  isDetailsView = false,
}) => {
  const navigate = useNavigate()
  const [inputAmount, setInputAmount] = React.useState('')
  const [couponDiscount, setCouponDiscount] = React.useState('')
  const [actualAmount, setActualAmount] = React.useState('')

  React.useEffect(() => {
    if (isDetailsView) {
      setInputAmount('3600.00')
      setCouponDiscount('-1080.00')
      setActualAmount('2520.00')
    }
  }, [isDetailsView])

  React.useEffect(() => {
    if (!isDetailsView && inputAmount) {
      const amount = parseFloat(inputAmount)
      if (!isNaN(amount)) {
        const discountPercent = parseFloat(coupon.value) / 100
        const discount = amount * discountPercent
        const final = amount - discount

        setCouponDiscount(`${discount <= 0 ? 0 : discount.toFixed(2)}`)
        setActualAmount(`${final <= 0 ? 0 : final.toFixed(2)}`)
      }
    }
  }, [inputAmount, coupon.value, isDetailsView])

  const canContinue = !isDetailsView && inputAmount && parseFloat(inputAmount) && parseFloat(inputAmount) > 0

  const handleContinue = () => {
    console.log('Continue with coupon usage')
  }

  return (
    <div className="min-h-screen bg-green-50">
      <Header
        title="Use Coupons"
        showActions={true}
        onBackClick={() => {
          //
          navigate('/my-coupon')
        }}
      />
      <CouponVisual coupon={coupon} />
      <div className="px-4 mb-6">
        <h2 className="text-2xl font-semibold text-gray-900 text-center">{coupon.title}</h2>
      </div>
      <div className="bg-white mx-4 p-4">
        {/* Till number */}
        <div className="px-4 mb-8">
          <div className="flex items-center">
            <span className="text-green-500 font-medium text-xl">Till number: </span>
            <span className="text-green-500 font-bold text-lg">{coupon.tillNumber}</span>
          </div>
        </div>

        {/* Input fields */}
        <div className="px-4 mb-8">
          <UseCouponInputField label="Input amount:" value={inputAmount} onChange={setInputAmount} placeholder="Please Enter" disabled={isDetailsView} />

          <UseCouponInputField label={isDetailsView ? 'Coupon discount:' : 'Coupon:'} value={couponDiscount} disabled={true} />

          <UseCouponInputField label="Actual amount to be paid:" value={actualAmount} disabled={true} />
        </div>
      </div>
      <div className="px-4 pb-8 mt-8">
        <button onClick={handleContinue} disabled={!canContinue} className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-200 ${canContinue ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg' : 'bg-green-200 text-green-400 cursor-not-allowed'}`}>
          CONTINUE
        </button>
      </div>
    </div>
  )
}

export default UseCoupon
