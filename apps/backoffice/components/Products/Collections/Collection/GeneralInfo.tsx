import TextInput from '@/components/Common/TextInput'
import { updateCollectionField } from '@/redux/collections/collections.reducer'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'

const GeneralInfo = () => {
  const { description, name } = useAppSelector(
    (state) => state.collections.collection
  )
  const dispatch = useAppDispatch()
  return (
    <div className="collections__general__info cm-border">
      <div className="mt-7">
        <TextInput
          labelTitle="Collection Name"
          name="categoryName"
          value={name}
          onChange={(e) => {
            dispatch(
              updateCollectionField({
                fieldName: 'name',
                value: e.target.value as string
              })
            )
          }}
        />
        <div className="mt-5">
          <label
            htmlFor="Description"
            className="text-primary-blue_dark_1 mb-4 block font-xs"
          >
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => {
              dispatch(
                updateCollectionField({
                  fieldName: 'description',
                  value: e.target.value as string
                })
              )
            }}
            name="Description"
            rows={4}
            className="w-full p-6 cm-border rounded-lg font-base"
          />
        </div>
      </div>
    </div>
  )
}

export default GeneralInfo
