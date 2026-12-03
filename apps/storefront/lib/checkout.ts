import type { SessionQuery } from '@/graphql/shbackend/gen/schema'
import type { CheckoutAddress } from './types'

export const EMPTY_FORM: CheckoutAddress = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  postalCode: '',
  country: 'NG'
}

export const REQUIRED_FIELDS: Array<[keyof CheckoutAddress, string]> = [
  ['firstName', 'first name'],
  ['lastName', 'last name'],
  ['email', 'email address'],
  ['phone', 'phone number'],
  ['street', 'street address'],
  ['city', 'city'],
  ['state', 'state'],
  ['country', 'country']
]

export const message = (
  errors: Array<{ messages?: string | null } | null> | null | undefined
) => errors?.map((error) => error?.messages).find(Boolean) || ''

export function detailsFromForm(
  form: CheckoutAddress,
  user: SessionQuery['myUserInfo']
): CheckoutAddress {
  return {
    ...form,
    firstName: form.firstName || user?.firstName || '',
    lastName: form.lastName || user?.lastName || '',
    email: form.email || user?.email || '',
    phone: form.phone || user?.phoneNumber || ''
  }
}
