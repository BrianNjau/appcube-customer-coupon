import React from 'react'

const LoadingSpinner: React.FC = () => {
  return (
    <div className="px-4 py-8 text-center">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
      <p className="mt-2 text-gray-500">Loading...</p>
    </div>
  )
}

export default LoadingSpinner
