import { updateCustomerField } from '@/redux/customers/customers.reducer'
import { useAppSelector } from '@/redux/hooks/hooks'
import { useDispatch } from 'react-redux'

const Note = () => {
  const notes = useAppSelector((state) => state.customers.customer.notes)
  const dispatch = useDispatch()
  return (
    <div className="customer__note">
      <h3 className="customer__note__heading">Notes</h3>
      <p className="font-xs my-6">
        Enter any extra information regarding this customer
      </p>
      <textarea
        onChange={(e) => {
          dispatch(
            updateCustomerField({
              fieldName: 'notes',
              value: e.target.value as string
            })
          )
        }}
        name="notes"
        value={notes || ''}
        rows={5}
        className="w-full p-6 cm-border rounded-lg font-base"
      />
    </div>
  )
}

export default Note
