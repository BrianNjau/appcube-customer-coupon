import { post } from '@/modules/services'
import { ApiConfig, TokenInfo } from '@/types/couponCenter'
import { defaultApiConfig } from '@/utils/apiConfig'
import { MiniProgramTokenManager } from '@/utils/helper'

export const myCouponsService = {
  async fetchMyCoupons(config: ApiConfig = defaultApiConfig): Promise<any[]> {
    try {
      // Get tokens from Mini Program first
      const tokenManager = MiniProgramTokenManager.getInstance()
      let tokens: TokenInfo

      try {
        console.log('Requesting tokens from Mini Program for my coupons...')
        tokens = await tokenManager.initialize()
        console.log('Tokens received, proceeding with my coupons call')
      } catch (error) {
        console.error('Failed to get tokens from Mini Program:', error)
        throw new Error('Authentication failed: Could not obtain tokens from Mini Program')
      }

      // POST body for your proxy service
      const postBody = {
        operation: 'myCoupons',
        tokens: {
          accessToken: tokens.accessToken,
          customerToken: tokens.customerToken,
        },
      }

      console.log('Calling proxy service for my coupons...')
      console.log('POST body:', {
        ...postBody,
        tokens: { accessToken: '[REDACTED]', customerToken: '[REDACTED]' },
      })

      // Use your custom post function
      const result = await post(config.baseUrl, postBody)

      console.log('My coupons proxy response:', result)

      // Handle your proxy response format with nested structure
      if (result && result.resCode === '0' && result.result && result.result.success) {
        // Extract my coupons from the nested structure
        const couponsData = result.result.data.body.coupons || result.result.data.body.myCoupons || []
        console.log('Extracted my coupons data:', couponsData)
        return this.transformMyCouponData(couponsData)
      } else if (result && result.resCode !== '0') {
        throw new Error(result.resMsg || 'API returned error code: ' + result.resCode)
      } else if (result && result.result && !result.result.success) {
        throw new Error(result.result.data?.body?.header?.responseDesc || 'Proxy service returned error')
      } else {
        throw new Error('Proxy service returned unexpected response format')
      }
    } catch (error) {
      console.error('Error calling my coupons proxy service:', error)
      throw error
    }
  },

  transformMyCouponData(coupons: any[]): any[] {
    if (!Array.isArray(coupons)) {
      console.warn('Expected coupons array, got:', coupons)
      return []
    }

    return coupons.map((coupon: any) => {
      const transformedStatus = this.determineCouponStatus(coupon)

      return {
        ...coupon, // Spread any additional fields
        id: coupon.couponId || `coupon-${Date.now()}`,
        type: coupon.valueType === 'FLAT' ? 'cashback' : 'discount',
        title: coupon.name || 'Discount Coupon',
        description: this.generateMyCouponDescription(coupon),
        value: this.getMyCouponValue(coupon),
        displayValue: this.generateMyCouponDisplayValue(coupon),
        validityPeriod: this.formatValidityPeriod(coupon.effectStartTime, coupon.effectEndTime),
        status: transformedStatus, // Make sure this gets the transformed status
        buttonText: 'USE',
        buttonVariant: transformedStatus === 'available' ? 'primary' : 'secondary',
        merchantId: coupon.merchantShortCode || coupon.merchantId,
        merchantName: coupon.merchantName,
        couponId: coupon.couponId,
        threshold: coupon.threshold,
        issuedTime: coupon.issuedTime,
        usageLink: coupon.usageLink,
        shortDesc: coupon.shortDesc,
        apiStatus: coupon.status, // Keep original API status for debugging
      }
    })
  },

  determineCouponType(coupon: any): 'discount' | 'cashback' {
    return coupon.valueType === 'FLAT' ? 'cashback' : 'discount'
  },

  determineCouponStatus(coupon: any): 'available' | 'used' | 'expired' {
    const currentTime = new Date()
    const endTime = coupon.effectEndTime ? new Date(coupon.effectEndTime) : null

    // Check if coupon is used/redeemed
    if (coupon.status === 'REDEEMED') {
      return 'used'
    }

    // Check if coupon is expired
    if (endTime && currentTime > endTime) {
      return 'expired'
    }

    // WAIT_REDEEM means available to use
    if (coupon.status === 'WAIT_REDEEM') {
      return 'available'
    }

    // Default fallback
    return 'available'
  },

  getMyCouponValue(coupon: any): string {
    if (coupon.valueType === 'FLAT') {
      return coupon.denomination?.toString() || '0'
    } else if (coupon.valueType === 'DISCOUNT') {
      return coupon.discountRatio?.toString() || '0'
    }
    return '0'
  },

  generateMyCouponDescription(coupon: any): string {
    const threshold = coupon.threshold || 0

    if (coupon.valueType === 'FLAT') {
      const denomination = coupon.denomination || 0
      return `Spend KSH.${threshold.toFixed(2)} and get KSH.${denomination.toFixed(2)} off`
    } else if (coupon.valueType === 'DISCOUNT') {
      const discountRatio = coupon.discountRatio || 0
      const maxDiscount = coupon.maxDiscountAmount || 0
      return `Spend KSH.${threshold.toFixed(2)} and get ${discountRatio}% off (max KSH.${maxDiscount.toFixed(2)})`
    }

    return `Spend KSH.${threshold.toFixed(2)} and save with this coupon`
  },

  generateMyCouponDisplayValue(coupon: any): string {
    if (coupon.valueType === 'FLAT') {
      return coupon.denomination?.toLocaleString() || '0'
    } else if (coupon.valueType === 'DISCOUNT') {
      return `${coupon.discountRatio}%`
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
