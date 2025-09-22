import { ErrorMessageProps } from '@/types/couponCenter'
import React from 'react'

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="px-4 py-8 text-center">
      <div className="text-red-500 mb-2">⚠️</div>
      <p className="text-gray-600 mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors duration-200">
          Try Again
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
