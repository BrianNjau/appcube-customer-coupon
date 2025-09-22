import { BottomNavigation } from '@/components/BottomNavigation'
import EmptyState from '@/components/EmptyState'
import ErrorMessage from '@/components/ErrorMessage'
import { Header } from '@/components/Header'
import LoadingSpinner from '@/components/LoadingSpinner'
import { ScanButton } from '@/components/ScanButton'
import { SearchBar } from '@/components/SearchBar'
import { StoreList } from '@/components/StoreList'
import { merchantService } from '@/services/merchantService'
import { CouponCenterProps, NavigationPage, Store } from '@/types/couponCenter'
import { defaultApiConfig } from '@/utils/apiConfig'
import { debugProxyCall } from '@/utils/helper'

import React from 'react'
import { useNavigate } from 'react-router-dom'

export const CouponCenter: React.FC<CouponCenterProps> = ({ apiConfig = defaultApiConfig }) => {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [activePage, setActivePage] = React.useState<NavigationPage>('/')
  const navigate = useNavigate()

  const [stores, setStores] = React.useState<Store[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const fetchMerchants = async () => {
    try {
      setLoading(true)
      setError(null)
      const merchantData: any = await merchantService.fetchMerchants(apiConfig)
      setStores(merchantData)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load merchants'
      setError(errorMessage)
      console.error('Failed to fetch merchants:', err)
    } finally {
      setLoading(false)
    }
  }

  // Load merchants on component mount
  React.useEffect(() => {
    fetchMerchants()
    // debugProxyCall(defaultApiConfig)
  }, [])

  const filteredStores = stores.filter((store): any => store.name.toLowerCase().includes(searchQuery.toLowerCase()))

  const handleStoreClick = (store: Store) => {
    console.log('Store clicked:', store.shortCode)
    // Navigate to store details or handle store selection
    navigate(`/merchant-coupons?merchantId=${store.shortCode}`)
  }

  const handleScanClick = () => {
    console.log('Scan button clicked')
    // Handle QR code scanning
  }

  const handleNavigation = (page: NavigationPage) => {
    setActivePage(page)
    console.log('Navigate to:', page)
    // Handle navigation logic (e.g., router navigation)
    navigate(page)
  }

  const handleRetry = () => {
    fetchMerchants()
  }

  return (
    <div className="min-h-screen bg-green-50">
      <Header title="Coupon Center" />

      <SearchBar value={searchQuery} onChange={setSearchQuery} />
      {loading ? (
        <LoadingSpinner />
      ) : error ? (
        <ErrorMessage message={error} onRetry={handleRetry} />
      ) : filteredStores.length === 0 ? (
        searchQuery ? (
          <div className="px-4 py-8 text-center">
            <div className="text-gray-400 mb-2">🔍</div>
            <p className="text-gray-500">No merchants found for {searchQuery}</p>
          </div>
        ) : (
          <EmptyState />
        )
      ) : (
        <StoreList stores={filteredStores} onStoreClick={handleStoreClick} />
      )}

      {/* <StoreList stores={filteredStores} onStoreClick={handleStoreClick} /> */}

      <ScanButton onClick={handleScanClick} />

      <BottomNavigation activePage={activePage} onNavigate={handleNavigation} />
    </div>
  )
}
