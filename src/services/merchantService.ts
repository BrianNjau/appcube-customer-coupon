import { post } from '@/modules/services'
import { ApiConfig, TokenInfo } from '@/types/couponCenter'
import { defaultApiConfig } from '@/utils/apiConfig'
import { MiniProgramTokenManager } from '@/utils/helper'
import { Store } from 'jotai/core/store'

export const merchantService = {
  async fetchMerchants(config: ApiConfig = defaultApiConfig): Promise<Store[]> {
    try {
      // Get tokens from Mini Program first
      const tokenManager = MiniProgramTokenManager.getInstance()
      let tokens: TokenInfo

      try {
        console.log('Requesting tokens from Mini Program...')
        tokens = await tokenManager.initialize()
        console.log('Tokens received, proceeding with API call')
      } catch (error) {
        console.error('Failed to get tokens from Mini Program:', error)
        throw new Error('Authentication failed: Could not obtain tokens from Mini Program')
      }

      // POST body for your proxy service
      const postBody = {
        operation: 'merchants',
        tokens: {
          accessToken: tokens.accessToken,
          customerToken: tokens.customerToken,
        },
      }

      console.log('POSTing to proxy service...')
      console.log('POST body:', { ...postBody, tokens: { accessToken: '[REDACTED]', customerToken: '[REDACTED]' } })

      // POST to your proxy service
      const result = await post(config.baseUrl, postBody)

      // Handle your proxy response format with nested structure
      if (result && result.resCode === '0' && result.result && result.result.success) {
        // Extract merchants from the nested structure
        const merchantsData = result.result.data.body.merchants
        console.log('Extracted merchants data:', merchantsData)
        return this.transformMerchantData(merchantsData)
      } else if (result && result.resCode !== '0') {
        throw new Error(result.resMsg || 'API returned error code: ' + result.resCode)
      } else if (result && result.result && !result.result.success) {
        throw new Error(result.result.data?.body?.header?.responseDesc || 'Proxy service returned error')
      } else {
        throw new Error('Proxy service returned unexpected response format')
      }
    } catch (error) {
      console.error('Error calling proxy service:', error)
      throw error
    }
  },

  transformMerchantData(data: any): Store[] {
    // Handle both array responses and paginated responses
    const merchants = Array.isArray(data) ? data : data.body.merchants || []

    return merchants.map((merchant: any, index: number) => ({
      shortCode: merchant.shortCode,
      name: merchant.name || merchant.businessName || merchant.storeName || merchant.merchantName || 'Unknown Store',
      icon: merchant.icon || getDefaultIcon(index),
      backgroundColor: merchant.backgroundColor || getDefaultBackgroundColor(index),
      textColor: merchant.textColor || getDefaultTextColor(index),
      ...merchant, // Spread any additional fields
    }))
  },
}

// Helper functions for default styling if not provided by API
const getDefaultIcon = (index: number): string => {
  const icons = ['🏪', '🏪', '🏪', '🏪', '🏪', '🏪', '🏪', '🏪']
  return icons[index % icons.length]
}

const getDefaultBackgroundColor = (index: number): string => {
  const colors = ['bg-blue-100', 'bg-green-100', 'bg-purple-100', 'bg-pink-100', 'bg-yellow-100', 'bg-indigo-100', 'bg-red-100', 'bg-gray-100']
  return colors[index % colors.length]
}

const getDefaultTextColor = (index: number): string => {
  const colors = ['text-blue-600', 'text-green-600', 'text-purple-600', 'text-pink-600', 'text-yellow-600', 'text-indigo-600', 'text-red-600', 'text-gray-600']
  return colors[index % colors.length]
}
