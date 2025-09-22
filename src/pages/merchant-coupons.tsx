import { BottomNavigation } from '@/components/BottomNavigation'
import ClaimModal from '@/components/ClaimModal'
import { CouponList } from '@/components/CouponList'
import { Header } from '@/components/Header'
import { ScanButton } from '@/components/ScanButton'
import { Coupon, MerchantCouponsProps, NavigationPage } from '@/types/couponCenter'
import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { merchantCouponsService } from '@/services/merchantCouponsService' // Adjust path to where you put the service
import NoCoupon from '../assets/noCoupon.png'
import { claimCouponService } from '@/services/claimCouponService'

const MerchantCoupons: React.FC<MerchantCouponsProps> = ({ merchantName = 'Merchant Coupons' }) => {
  const [activePage, setActivePage] = React.useState<NavigationPage>('/')
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [selectedCoupon, setSelectedCoupon] = React.useState<Coupon | null>(null)
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const merchantId = searchParams.get('merchantId')
  const [coupons, setCoupons] = React.useState<Coupon[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [claimingCoupons, setClaimingCoupons] = React.useState<Set<string>>(new Set())
  const [modalState, setModalState] = React.useState({
    isOpen: false,
    isError: false,
    coupon: null,
    errorMessage: '',
    errorCode: '',
    errorDetails: '',
  })

  React.useEffect(() => {
    const fetchCoupons = async () => {
      if (!merchantId) {
        setError('Merchant ID not provided')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        setError(null)
        console.log('Fetching coupons for merchant:', merchantId)

        const fetchedCoupons = await merchantCouponsService.fetchMerchantCoupons(merchantId)
        setCoupons(fetchedCoupons)
      } catch (err) {
        console.error('Failed to fetch merchant coupons:', err)
        setError(err instanceof Error ? err.message : 'Failed to load coupons')
      } finally {
        setLoading(false)
      }
    }

    fetchCoupons()
  }, [merchantId])

  const handleCouponAction = async (coupon: any) => {
    if (coupon.buttonText === 'CLAIM') {
      try {
        setClaimingCoupons((prev) => new Set(prev).add(coupon.id))

        const result = await claimCouponService.claimCoupon(coupon.couponStockId)

        if (result.success) {
          // Show success modal
          setModalState({
            isOpen: true,
            isError: false,
            coupon: {
              ...coupon,
              claimedCouponId: result.couponId,
              validUntil: result.effectEndTime,
            },
            errorMessage: '',
            errorCode: '',
            errorDetails: '',
          })
        } else {
          // Show error modal
          setModalState({
            isOpen: true,
            isError: true,
            coupon: coupon,
            errorMessage: result.errorMessage,
            errorCode: result.errorCode,
            errorDetails: result.details,
          })
        }
      } catch (error) {
        // Show error modal for unexpected errors
        setModalState({
          isOpen: true,
          isError: true,
          coupon: coupon,
          errorMessage: error instanceof Error ? error.message : 'An unexpected error occurred',
          errorCode: '',
          errorDetails: '',
        })
      } finally {
        setClaimingCoupons((prev) => {
          const newSet = new Set(prev)
          newSet.delete(coupon.id)
          return newSet
        })
      }
    }
  }

  const handleCloseModal = () => {
    setModalState({
      isOpen: false,
      isError: false,
      coupon: null,
      errorMessage: '',
      errorCode: '',
      errorDetails: '',
    })
  }
  const handleUseNow = (coupon: Coupon) => {
    console.log('Use now clicked for coupon:', coupon)
    setIsModalOpen(false)
    setSelectedCoupon(null)
    // Handle immediate coupon usage
    navigate(`/my-coupon`)
  }

  const handleScanClick = () => {
    console.log('Scan button clicked')
    // Handle QR code scanning
  }

  const handleNavigation = (page: NavigationPage) => {
    setActivePage(page)
    console.log('Navigate to:', page)
    navigate(page)
    // Handle navigation logic
  }

  // const handleMoreClick = () => {
  //   console.log('More options clicked')
  // }

  // const handleInfoClick = () => {
  //   console.log('Info clicked')
  // }

  return (
    <div className="min-h-screen bg-green-50">
      <Header
        title="Merchant Coupons"
        showActions={true}
        onBackClick={() => {
          //
          navigate('/')
        }}
      />
      {/* <CouponList coupons={coupons} onCouponAction={handleCouponAction} /> */}
      {loading ? (
        <div className="px-4 py-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-500"></div>
          <p className="mt-2 text-gray-500">Loading coupons...</p>
        </div>
      ) : error ? (
        <div className="px-4 py-8 text-center">
          <div className="text-red-500 mb-2">⚠️</div>
          <p className="text-gray-600 mb-4">{error}</p>
          <button onClick={() => window.location.reload()} className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
            Try Again
          </button>
        </div>
      ) : coupons.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-2">
            <img src={NoCoupon} alt="No Coupons" className="mt-12 mx-auto my-auto mb-4 w-60 h-50" />
          </div>
          <p className="text-gray-500">No coupon found</p>
        </div>
      ) : (
        <CouponList
          coupons={coupons.map((coupon) => ({
            ...coupon,
            buttonText: claimingCoupons.has(coupon.id) ? 'CLAIMING...' : coupon.buttonText,
            buttonVariant: claimingCoupons.has(coupon.id) ? 'secondary' : coupon.buttonVariant,
          }))}
          onCouponAction={handleCouponAction}
        />
      )}
      <ScanButton onClick={handleScanClick} />
      <BottomNavigation activePage={activePage} onNavigate={handleNavigation} />
      <ClaimModal isOpen={modalState.isOpen} coupon={modalState.coupon} onClose={handleCloseModal} onUseNow={handleUseNow} isError={modalState.isError} errorMessage={modalState.errorMessage} errorCode={modalState.errorCode} errorDetails={modalState.errorDetails} />
    </div>
  )
}

export default React.memo(MerchantCoupons)
