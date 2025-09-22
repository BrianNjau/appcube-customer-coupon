import { post } from '@/modules/services'
import { ApiConfig, TokenInfo } from '@/types/couponCenter'
import { defaultApiConfig } from '@/utils/apiConfig'
import { MiniProgramTokenManager } from '@/utils/helper'

export const merchantCouponsService = {
  async fetchMerchantCoupons(merchantId: string, config: ApiConfig = defaultApiConfig): Promise<any[]> {
    try {
      // Get tokens from Mini Program first
      const tokenManager = MiniProgramTokenManager.getInstance()
      let tokens: TokenInfo

      try {
        console.log('Requesting tokens from Mini Program for merchant coupons...')
        tokens = await tokenManager.initialize()
        console.log('Tokens received, proceeding with merchant coupons call')
      } catch (error) {
        console.error('Failed to get tokens from Mini Program:', error)
        throw new Error('Authentication failed: Could not obtain tokens from Mini Program')
      }

      // POST body for your proxy service
      const postBody = {
        operation: 'availableCoupons',
        merchantId: merchantId,
        tokens: {
          accessToken: tokens.accessToken,
          customerToken: tokens.customerToken,
        },
        // params: {
        //   offset: 0,
        //   limit: 100,
        //   status: 'available'
        // }
      }

      console.log('Calling proxy service for merchant coupons...')
      console.log('POST body:', {
        ...postBody,
        tokens: { accessToken: '[REDACTED]', customerToken: '[REDACTED]' },
        merchantId: merchantId,
      })

      const result = await post(config.baseUrl, postBody)

      console.log('Merchant coupons proxy response:', result)

      // Handle your proxy response format with nested structure
      if (result && result.resCode === '0' && result.result && result.result.success) {
        // Extract couponStocks from the nested structure
        const couponsData = result.result.data.body.couponStocks || []
        console.log('Extracted coupon stocks data:', couponsData)
        return this.transformCouponData(couponsData)
      } else if (result && result.resCode !== '0') {
        throw new Error(result.resMsg || 'API returned error code: ' + result.resCode)
      } else if (result && result.result && !result.result.success) {
        throw new Error(result.result.data?.body?.header?.responseDesc || 'Proxy service returned error')
      } else {
        throw new Error('Proxy service returned unexpected response format')
      }
    } catch (error) {
      console.error('Error calling merchant coupons proxy service:', error)
      throw error
    }
  },

  transformCouponData(couponStocks: any[]): any[] {
    if (!Array.isArray(couponStocks)) {
      console.warn('Expected couponStocks array, got:', couponStocks)
      return []
    }

    return couponStocks.map((couponStock: any) => ({
      id: couponStock.couponStockId || `coupon-${Date.now()}`,
      type: couponStock.valueType === 'FLAT' ? 'cashback' : 'discount',
      title: couponStock.name || 'Discount Coupon',
      description: this.generateDescription(couponStock),
      value: this.getValue(couponStock),
      displayValue: this.generateDisplayValue(couponStock),
      validityPeriod: this.formatValidityPeriod(couponStock.effectStartTime, couponStock.effectEndTime),
      buttonText: 'CLAIM',
      buttonVariant: 'primary',
      merchantId: couponStock.merchantShortCode,
      merchantName: couponStock.merchantName,
      threshold: couponStock.threshold,
      maxCouponPerUser: couponStock.maxCouponPerUser,
      businessType: couponStock.businessType,
      couponType: couponStock.couponType,
      couponStockId: couponStock.couponStockId, // Keep this for claiming
      // Keep additional fields for DISCOUNT type
      discountRatio: couponStock.discountRatio,
      maxDiscountAmount: couponStock.maxDiscountAmount,
      denomination: couponStock.denomination,
      valueType: couponStock.valueType,
      ...couponStock, // Spread any additional fields
    }))
  },

  getValue(couponStock: any): string {
    if (couponStock.valueType === 'FLAT') {
      return couponStock.denomination?.toString() || '0'
    } else if (couponStock.valueType === 'DISCOUNT') {
      return couponStock.discountRatio?.toString() || '0'
    }
    return '0'
  },

  generateDescription(couponStock: any): string {
    const threshold = couponStock.threshold || 0

    if (couponStock.valueType === 'FLAT') {
      const denomination = couponStock.denomination || 0
      return `Spend KSH.${threshold.toFixed(2)} and get KSH.${denomination.toFixed(2)} off`
    } else if (couponStock.valueType === 'DISCOUNT') {
      const discountRatio = couponStock.discountRatio || 0
      const maxDiscount = couponStock.maxDiscountAmount || 0
      return `Spend KSH.${threshold.toFixed(2)} and get ${discountRatio}% off (max KSH.${maxDiscount.toFixed(2)})`
    }
    return `Spend KSH.${threshold.toFixed(2)} and save with this coupon`
  },

  generateDisplayValue(couponStock: any): string {
    if (couponStock.valueType === 'FLAT') {
      return couponStock.denomination?.toLocaleString() || '0'
    } else if (couponStock.valueType === 'DISCOUNT') {
      return `${couponStock.discountRatio}%`
    }
    return '0'
  },

  formatValidityPeriod(startTime: string, endTime: string): string {
    if (!endTime) return 'Not specified'

    try {
      // Convert from "2025-10-17 20:00:00" to "2025/10/17 20:00"
      const formatted = endTime.replace(/(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2}):\d{2}/, '$1/$2/$3 $4')
      return `Valid until: ${formatted}`
    } catch (error) {
      return endTime
    }
  },
}
