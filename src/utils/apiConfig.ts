import { ApiConfig } from '@/types/couponCenter'
import { Constants } from './constants'

export const defaultApiConfig: ApiConfig = {
  baseUrl: Constants.BASE_URL,
  endpoints: {
    getCustomerToken: '/openmarketing/v1/auth/customer/token/dmAppcube',
    queryMerchantList: '/openmarketing/v1/merchants?offset=0&limit=1000&hasAvailableCoupons=Y',
    queryAvailableCoupons: '/openmarketing/v1/customer/couponstock/available?offset=0&limit=10&merchantCode=',
    queryMyCouponList: '/openmarketing/v1/customer/coupons?offset=0&limit=100',
    queryCouponDetail: '/openmarketing/v1/customer/coupons/',
    claimCustomerCoupon: '/openmarketing/v1/coupon/claim',
    queryCustomerOrder: '/service/kbz__MerchatVoucher/1.0.0/queryOrderDetail?couponId=',
    createCustomerOrder: '/service/kbz__MerchatVoucher/1.0.0/createOrder',
    updateCustomerPayment: 'service/kbz__MerchatVoucher/1.0.0/updatePaymentId',
  },
  headers: {
    'Content-Type': 'application/json',

    // 'X-App-Key': Constants.X_APP_KEY,
    // 'X-Customer-Identifier': '',
    // 'X-Customer-IdentityID': '',
  },
}
