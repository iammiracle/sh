/**
 * Minimal Flutterwave Inline loader.
 *
 * The official checkout script is loaded only when the shopper chooses to pay.
 * We do not use a wrapper package: the public key must go to Flutterwave and
 * nowhere else, and a wrapper is one more supply-chain dependency for a
 * payment path.
 */
const SCRIPT_URL = 'https://checkout.flutterwave.com/v3.js'

export interface FlutterwaveResponse {
  status: string
  tx_ref: string
  transaction_id: number
  amount: number
  currency: string
  flw_ref: string
}

export interface FlutterwaveConfig {
  public_key: string
  tx_ref: string
  amount: number
  currency: string
  payment_options?: string
  customer: {
    email: string
    phone_number: string
    name: string
  }
  customizations: {
    title: string
    description: string
    logo: string
  }
  meta?: Record<string, unknown>
}

interface FlutterwaveWindow extends Window {
  FlutterwaveCheckout?: (config: Record<string, unknown>) => void
}

let scriptPromise: Promise<void> | null = null

function loadScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Payment is only available in the browser.'))
  }
  const flutterwaveWindow = window as FlutterwaveWindow
  if (flutterwaveWindow.FlutterwaveCheckout) return Promise.resolve()
  if (scriptPromise) return scriptPromise

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${SCRIPT_URL}"]`
    )
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true })
      existing.addEventListener('error', () => reject(new Error('Could not load payment.')), {
        once: true
      })
      return
    }

    const script = document.createElement('script')
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Could not load payment.'))
    document.head.appendChild(script)
  })

  return scriptPromise
}

export async function openFlutterwave(
  config: FlutterwaveConfig,
  handlers: {
    onSuccess: (response: FlutterwaveResponse) => void
    onClose: () => void
  }
): Promise<void> {
  await loadScript()
  const flutterwaveWindow = window as FlutterwaveWindow
  if (!flutterwaveWindow.FlutterwaveCheckout) {
    throw new Error('Payment is not available right now.')
  }

  flutterwaveWindow.FlutterwaveCheckout({
    ...config,
    callback: (response: FlutterwaveResponse) => handlers.onSuccess(response),
    onclose: handlers.onClose
  })
}
