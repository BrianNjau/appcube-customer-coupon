// Types
export interface Store {
  id?: string

  name: string
  icon?: string
  backgroundColor?: string
  textColor?: string
  shortCode?: string
}

export type NavigationPage = '/' | '/coupon-center' | '/my-coupon'
export type CouponTab = 'available' | 'used' | 'expired'

export interface NavigationItem {
  id: NavigationPage
  icon: React.ComponentType<any>
  label: string
  isActive: boolean
}
export interface HeaderProps {
  title: string
  showActions?: boolean
  onBackClick?: () => void
}

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export interface StoreListProps {
  stores: Store[]
  onStoreClick?: (store: Store) => void
}

export interface ScanButtonProps {
  onClick?: () => void
}

export interface BottomNavigationProps {
  activePage: NavigationPage
  onNavigate: (page: NavigationPage) => void
}

export interface Coupon {
  id: string
  couponStockId?: string | any
  claimedCouponId?: string
  type: 'discount' | 'cashback'
  title: string
  description: string
  value: string
  displayValue: string
  validityPeriod: string
  validUntil?: string
  buttonText: 'CLAIMING...' | 'CLAIM' | 'USE'
  buttonVariant: 'primary' | 'secondary'
  status?: 'available' | 'used' | 'expired'
  tillNumber?: string
}

export interface CouponCardProps {
  coupon: Coupon
  onButtonClick: (coupon: Coupon) => void
}

export interface CouponListProps {
  coupons: Coupon[]
  onCouponAction: (coupon: Coupon) => void
}

export interface MerchantCouponsProps {
  merchantName?: string
}

export interface ClaimSuccessModalProps {
  isOpen: boolean
  coupon: Coupon | null
  onClose: () => void
  onUseNow: (coupon: Coupon) => void
}

export interface TabNavigationProps {
  activeTab: CouponTab
  onTabChange: (tab: CouponTab) => void
}

export interface MyCouponCardProps {
  coupon: Coupon
  onUseClick: (coupon: Coupon) => void
  onDetailsClick?: (coupon: Coupon) => void
}
export interface MyCouponListProps {
  coupons: Coupon[]
  onCouponUse: (coupon: Coupon) => void
}
export interface CouponVisualProps {
  coupon: Coupon
}

export interface UseCouponProps {
  coupon?: Coupon
  isDetailsView?: boolean
}
export interface InputFieldProps {
  label: string
  value: string
  onChange?: (value: string) => void
  placeholder?: string
  disabled?: boolean
  prefix?: string
}

// ErrorMessage Component
export interface ErrorMessageProps {
  message: string
  onRetry?: () => void
}

export interface ApiConfig {
  baseUrl: string
  endpoints: {
    getCustomerToken: string
    queryMerchantList: string
    queryAvailableCoupons: string
    queryMyCouponList: string
    claimCustomerCoupon: string
    queryCouponDetail: string
    createCustomerOrder: string
    queryCustomerOrder: string
    updateCustomerPayment: string
  }
  headers?: Record<string, string>
}

export interface TokenInfo {
  accessToken: string
  customerToken: string
}

export interface CouponCenterProps {
  apiConfig?: ApiConfig
}
