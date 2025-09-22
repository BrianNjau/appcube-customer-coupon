import { post } from '@/modules/services'
import { ApiConfig, TokenInfo } from '@/types/couponCenter'

export class MiniProgramTokenManager {
  private static instance: MiniProgramTokenManager
  private tokens: TokenInfo | null = null
  private isScriptLoaded = false
  private isInitialized = false
  private initPromise: Promise<TokenInfo> | null = null

  public static getInstance(): MiniProgramTokenManager {
    if (!MiniProgramTokenManager.instance) {
      MiniProgramTokenManager.instance = new MiniProgramTokenManager()
    }
    return MiniProgramTokenManager.instance
  }

  public async initialize(): Promise<TokenInfo> {
    if (this.isInitialized && this.tokens) {
      return this.tokens
    }

    if (this.initPromise) {
      return this.initPromise
    }

    this.initPromise = this.loadMiniProgramScript()
    return this.initPromise
  }

  private loadMiniProgramScript(): Promise<TokenInfo> {
    return new Promise((resolve, reject) => {
      if (this.isScriptLoaded && (window as any).my) {
        this.setupTokenListener(resolve, reject)
        return
      }

      const script = document.createElement('script')
      script.src = 'https://appx/web-view.min.js'
      script.async = true

      script.onload = () => {
        console.log('Mini Program script loaded successfully')
        this.isScriptLoaded = true
        this.setupTokenListener(resolve, reject)
      }

      script.onerror = () => {
        console.error('Failed to load Mini Program script')
        reject(new Error('Failed to load Mini Program script'))
      }

      document.body.appendChild(script)
    })
  }

  private setupTokenListener(resolve: (value: TokenInfo) => void, reject: (reason: any) => void): void {
    if (!(window as any).my) {
      reject(new Error('Mini Program API not available'))
      return
    }

    const my = (window as any).my

    // Set up timeout for token response
    const timeout = setTimeout(() => {
      console.error('Mini Program token timeout - no tokens received within 10 seconds')
      reject(new Error('Token request timeout - Mini Program did not respond'))
    }, 10000) // 10 second timeout

    // Listen for messages from Mini Program
    my.onMessage = (e: any) => {
      console.log('Received message from Mini Program:', e)

      try {
        // Check if the message contains tokens
        if (e.accessToken && e.customerToken) {
          this.tokens = {
            accessToken: e.accessToken,
            customerToken: e.customerToken,
          }

          clearTimeout(timeout)
          this.isInitialized = true
          console.log('Tokens received successfully from Mini Program')
          resolve(this.tokens)
        } else if (e.accessToken || e.customerToken) {
          // Partial tokens received - log warning but continue waiting
          console.warn('Partial tokens received:', e)
        } else {
          // Other message types - log but continue waiting
          console.log('Non-token message received:', e)
        }
      } catch (error) {
        console.error('Error processing Mini Program token message:', error)
        clearTimeout(timeout)
        reject(error)
      }
    }

    // Send initial message to Mini Program to request tokens
    try {
      my.postMessage({
        name: 'SSO',
        timestamp: Date.now(),
      })
      console.log('Sent token request to Mini Program')
    } catch (error) {
      console.error('Error sending token request to Mini Program:', error)
      clearTimeout(timeout)
      reject(error)
    }
  }

  public getTokens(): TokenInfo | null {
    return this.tokens
  }
  public updateTokens(newTokens: TokenInfo): void {
    this.tokens = newTokens
    console.log('Tokens updated manually')
  }

  public clearTokens(): void {
    this.tokens = null
    this.isInitialized = false
    this.initPromise = null
    console.log('Tokens cleared')
  }

  // Method to refresh tokens if needed
  public async refreshTokens(): Promise<TokenInfo> {
    console.log('Requesting token refresh from Mini Program')
    this.clearTokens()
    return this.initialize()
  }
}

export const debugProxyCall = async (config: ApiConfig) => {
  try {
    console.log('Testing proxy connection with custom post function...')

    // Test POST body with dummy tokens
    const testBody = {
      operation: 'merchants',
      tokens: {
        accessToken: '0000000001Q70Ol5lu0f:trEuhegINRYkKZJFJ/FoFg4ur6Cmfd2Mae1FSOPfj9Y=',
        customerToken: 'Customer-897091bd9268c5cca12ea8fde5996801-2300832193eb72c0b7a4e06c978517a1',
      },
    }

    console.log('Testing URL:', config.baseUrl)
    console.log('Test POST body:', testBody)

    // Use your custom post function
    const response = await post(config.baseUrl, testBody)

    console.log('Response data:', response)

    if (response && typeof response === 'object') {
      if (response.success) {
        console.log('Proxy test successful:', response)
        return response.data
      } else {
        console.log('Proxy returned error:', response.error)
        return []
      }
    } else {
      console.log('Unexpected response format:', response)
      return []
    }
  } catch (error) {
    console.error('Debug proxy call failed:', error)
    return []
  }
}
