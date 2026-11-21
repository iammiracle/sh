export function money(
  value: number | string | null | undefined,
  currency = 'NGN'
): string {
  const amount = Number(value ?? 0)
  const safe = Number.isFinite(amount) ? amount : 0

  try {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: currency || 'NGN',
      maximumFractionDigits: 2
    }).format(safe)
  } catch {
    return `${currency || 'NGN'} ${safe.toFixed(2)}`
  }
}

export function shortDate(value: string | null | undefined): string {
  if (!value) return ''
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date(value))
}

export function initials(name: string | null | undefined): string {
  const parts = (name || 'Store').trim().split(/\s+/).slice(0, 2)
  return parts.map((part) => part[0]?.toUpperCase() || '').join('')
}

export function cx(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}

/** Only allow http(s) or root-relative URLs from merchant-controlled fields. */
export function safeUrl(value: string | null | undefined): string | undefined {
  if (!value) return undefined
  if (value.startsWith('/') && !value.startsWith('//')) return value
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.toString() : undefined
  } catch {
    return undefined
  }
}
