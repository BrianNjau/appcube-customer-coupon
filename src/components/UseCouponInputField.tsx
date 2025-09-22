import { InputFieldProps } from '@/types/couponCenter'
import React from 'react'

const UseCouponInputField: React.FC<InputFieldProps> = ({ label, value, onChange, placeholder, disabled = false, prefix = 'KSH.' }) => {
  return (
    <div className="mb-6">
      <label className="block text-gray-900 font-medium mb-2">{label}</label>
      <div className={`flex items-center bg-gray-100 rounded-lg px-4 py-4 ${disabled ? 'opacity-60' : ''}`}>
        <span className="text-gray-500 mr-2">{prefix}</span>
        {disabled ? <span className="text-gray-900 flex-1">{value || '—'}</span> : <input type="text" value={value} onChange={(e) => onChange?.(e.target.value)} placeholder={placeholder} className="flex-1 bg-transparent text-gray-900 placeholder-gray-400 focus:outline-none" disabled={disabled} />}
      </div>
    </div>
  )
}

export default UseCouponInputField
