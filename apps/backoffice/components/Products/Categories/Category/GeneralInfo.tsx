import TextInput from '@/components/Common/TextInput'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateCategoryField } from '@/redux/categories/categories.reducer'

const GeneralInfo = () => {
  const dispatch = useAppDispatch()
  const { name, description } = useAppSelector(
    (state) => state.categories.category
  )
  return (
    <div className="edit__general__info cm-border ">
      <div className="mt-7">
        <TextInput
          labelTitle="Category Name"
          name="name"
          onChange={(e) => {
            dispatch(
              updateCategoryField({
                fieldName: 'name',
                value: e.target.value as string
              })
            )
          }}
          value={name as string}
        />
        <div className="mt-5">
          <label
            htmlFor="Description"
            className="text-primary-blue_dark_1 mb-4 block font-xs"
          >
            Description
          </label>
          <textarea
            name="description"
            rows={4}
            onChange={(e) => {
              dispatch(
                updateCategoryField({
                  fieldName: 'description',
                  value: e.target.value as string
                })
              )
            }}
            value={description as string}
            className="w-full p-6 cm-border rounded-lg font-base"
          />
        </div>
      </div>
    </div>
  )
}

export default GeneralInfo
