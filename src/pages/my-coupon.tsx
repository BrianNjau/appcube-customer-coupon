import { BottomNavigation } from '@/components/BottomNavigation'
import { Header } from '@/components/Header'
import MyCouponList from '@/components/MyCouponList'
import { ScanButton } from '@/components/ScanButton'
import TabNavigation from '@/components/TabNavigation'
import { myCouponsService } from '@/services/myCouponsService'
import { Coupon, CouponTab, NavigationPage } from '@/types/couponCenter'
import React from 'react'
import { useNavigate } from 'react-router-dom'

const MyCoupons = () => {
  const [activeTab, setActiveTab] = React.useState<CouponTab>('available')
  const [activePage, setActivePage] = React.useState<NavigationPage>('/my-coupon')
  const [allCoupons, setAllCoupons] = React.useState<any[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const navigate = useNavigate()

  React.useEffect(() => {
    const fetchMyCoupons = async () => {
      try {
        setLoading(true)
        setError(null)
        const fetchedCoupons = await myCouponsService.fetchMyCoupons()

        // DEBUG LOGS
        console.log('Raw API response should show WAIT_REDEEM status')
        console.log('Transformed coupons:', fetchedCoupons)
        console.log('First coupon status after transform:', fetchedCoupons[0]?.status)

        setAllCoupons(fetchedCoupons)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load coupons')
      } finally {
        setLoading(false)
      }
    }

    fetchMyCoupons()
  }, [])
  const filteredCoupons = allCoupons.filter((coupon) => coupon.status === activeTab)
  const handleCouponUse = (coupon: Coupon) => {
    console.log('Use coupon:', coupon)
    // Handle coupon usage
    navigate(`/use-coupon?id=${coupon.id}`)
  }
  const handleScanClick = () => {
    console.log('Scan button clicked')
    // Handle QR code scanning
  }

  const handleNavigation = (page: NavigationPage) => {
    setActivePage(page)
    console.log('Navigate to:', page)
    // Handle navigation logic
    navigate(page)
  }

  return (
    <div className="min-h-screen bg-green-50">
      <Header
        title="My Coupons"
        showActions={true}
        onBackClick={() => {
          //
          navigate('/')
        }}
      />

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <MyCouponList coupons={filteredCoupons} onCouponUse={handleCouponUse} />

      <ScanButton onClick={handleScanClick} />

      <BottomNavigation activePage={activePage} onNavigate={handleNavigation} />
    </div>
  )
}

export default React.memo(MyCoupons)
