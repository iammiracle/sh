export const errorText = (
  errors: Array<{ messages?: string | null } | null> | null | undefined
) => errors?.map((error) => error?.messages).find(Boolean) || ''

export function safeNextPath(next: string | string[] | undefined): string {
  return typeof next === 'string' && next.startsWith('/') && !next.startsWith('//')
    ? next
    : '/account'
}
