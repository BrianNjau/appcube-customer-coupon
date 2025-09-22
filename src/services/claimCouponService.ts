import { post } from '@/modules/services'
import { ApiConfig, TokenInfo } from '@/types/couponCenter'
import { defaultApiConfig } from '@/utils/apiConfig'
import { MiniProgramTokenManager } from '@/utils/helper'

export const claimCouponService = {
  async claimCoupon(couponStockId: string, config: ApiConfig = defaultApiConfig): Promise<any> {
    try {
      // Get tokens from Mini Program first
      const tokenManager = MiniProgramTokenManager.getInstance()
      let tokens: TokenInfo

      try {
        console.log('Requesting tokens from Mini Program for claim coupon...')
        tokens = await tokenManager.initialize()
        console.log('Tokens received, proceeding with claim coupon call')
      } catch (error) {
        console.error('Failed to get tokens from Mini Program:', error)
        throw new Error('Authentication failed: Could not obtain tokens from Mini Program')
      }

      // POST body for your proxy service
      const postBody = {
        operation: 'claimCoupon',
        couponStockId: couponStockId,
        tokens: {
          accessToken: tokens.accessToken,
          customerToken: tokens.customerToken,
        },
      }

      console.log('Calling proxy service for claim coupon...')
      console.log('POST body:', {
        ...postBody,
        tokens: { accessToken: '[REDACTED]', customerToken: '[REDACTED]' },
        couponStockId: couponStockId,
      })

      // Use your custom post function
      const result = await post(config.baseUrl, postBody)

      console.log('Claim coupon proxy response:', result)

      // Handle your proxy response format with nested structure
      if (result && result.resCode === '0' && result.result && result.result.success) {
        // Check if the inner operation was successful
        const claimData = result.result.data.body
        const header = claimData.header

        if (header.success) {
          // Successful claim
          console.log('Claim coupon successful:', claimData)

          return {
            success: true,
            couponId: claimData.couponId,
            couponStockId: claimData.couponStockId,
            effectStartTime: claimData.effectStartTime,
            effectEndTime: claimData.effectEndTime,
            orderId: header.orderId,
            message: header.responseDesc || 'Coupon claimed successfully',
          }
        } else {
          // Inner operation failed (like inventory not enough)
          console.log('Claim failed with business error:', header)

          return {
            success: false,
            errorCode: header.responseCode,
            errorMessage: header.responseDesc || 'Failed to claim coupon',
            errorCause: header.errorCause,
            errorSolution: header.errorSolution,
            orderId: header.orderId,
            details: header.referenceDatas?.payment_error_params || null,
          }
        }
      } else if (result && result.resCode !== '0') {
        // Outer API error
        throw new Error(result.resMsg || 'API returned error code: ' + result.resCode)
      } else {
        throw new Error('Proxy service returned unexpected response format')
      }
    } catch (error) {
      console.error('Error calling claim coupon proxy service:', error)
      throw error
    }
  },
}
