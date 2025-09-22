import React from 'react'

const EmptyState: React.FC = () => {
  return (
    <div className="px-4 py-8 text-center">
      <div className="text-gray-400 mb-2">🏪</div>
      <p className="text-gray-500">No merchants found</p>
    </div>
  )
}

export default EmptyState
