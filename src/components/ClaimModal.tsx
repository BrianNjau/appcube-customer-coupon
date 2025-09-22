import { ClaimSuccessModalProps } from '@/types/couponCenter'
import React from 'react'

interface ClaimModalProps extends Omit<ClaimSuccessModalProps, 'onUseNow'> {
  isOpen: boolean
  coupon: any
  onClose: () => void
  onUseNow?: (coupon: any) => void
  // Add error-specific props
  isError?: boolean
  errorMessage?: string
  errorCode?: string
  errorDetails?: string
}
const ClaimModal: React.FC<ClaimModalProps> = ({ isOpen, coupon, onClose, onUseNow, isError = false, errorMessage, errorCode, errorDetails }) => {
  if (!isOpen || !coupon) return null
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-sm mx-4 shadow-xl">
        <div className="text-center">
          {/* Icon - Success or Error */}
          <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${isError ? 'bg-red-100' : 'bg-green-100'}`}>
            {isError ? (
              // Error Icon
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Success Icon
              <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </div>

          {/* Title */}
          <h2 className={`text-xl font-semibold mb-2 ${isError ? 'text-red-900' : 'text-gray-900'}`}>{isError ? 'Claim Failed' : 'Claim Success!'}</h2>

          {/* Message */}
          <div className="mb-6">
            {isError ? (
              <div className="space-y-2">
                <p className="text-red-600 text-sm font-medium">{errorMessage || 'Failed to claim coupon'}</p>
                {errorCode && <p className="text-gray-500 text-xs">Error Code: {errorCode}</p>}
                {errorDetails && <p className="text-gray-600 text-xs bg-gray-50 p-2 rounded">{errorDetails}</p>}
              </div>
            ) : (
              <p className="text-gray-600 text-sm">Your {coupon.title.toLowerCase()} has been successfully claimed and added to your coupons.</p>
            )}
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            {!isError && onUseNow && (
              <button onClick={() => onUseNow(coupon)} className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-full font-medium transition-colors duration-200">
                USE NOW
              </button>
            )}
            <button onClick={onClose} className={`w-full py-3 px-4 rounded-full font-medium transition-colors duration-200 ${isError ? 'bg-red-100 hover:bg-red-200 text-red-700' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}>
              {isError ? 'TRY AGAIN' : 'CLOSE'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClaimModal
