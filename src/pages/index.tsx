import { useTitle } from 'react-use'
import * as React from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, MoreHorizontal, Info, QrCode, Home, TicketSlash, TicketsIcon } from 'lucide-react'
import { CouponCenter } from './coupon-center'

interface Store {
  id: string
  name: string
  icon: string
  backgroundColor: string
  textColor: string
}

export default React.memo(function IndexPage() {
  useTitle('Merchant Coupon Mini Program')
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = React.useState('')

  const stores: Store[] = [
    {
      id: '1',
      name: 'Stars & Moon Store',
      icon: '⭐',
      backgroundColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      id: '2',
      name: 'Push Collections & Accessories',
      icon: '🛍️',
      backgroundColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      id: '3',
      name: 'Starbucks Starbucks Starbucks Starb...',
      icon: '☕',
      backgroundColor: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      id: '4',
      name: 'Yi ran store',
      icon: '🏪',
      backgroundColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      id: '5',
      name: 'Vtarbucks Starbucks Starbucks',
      icon: '☕',
      backgroundColor: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    {
      id: '6',
      name: 'Zxarbucks Zxarbucks ZxarBucks',
      icon: '☕',
      backgroundColor: 'bg-indigo-100',
      textColor: 'text-indigo-600',
    },
    {
      id: '7',
      name: 'Qtarbucks Qtarbucks Qtarbucks',
      icon: '☕',
      backgroundColor: 'bg-gray-100',
      textColor: 'text-gray-600',
    },
    {
      id: '8',
      name: 'Yi ran store',
      icon: '🏪',
      backgroundColor: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
  ]

  const filteredStores = stores.filter((store) => store.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return <CouponCenter />
})
