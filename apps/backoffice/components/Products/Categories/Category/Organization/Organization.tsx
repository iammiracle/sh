import Select from 'react-select'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateCategoryField } from '@/redux/categories/categories.reducer'
import { useMemo } from 'react'

interface OrganizationProps {
  data: { name: string; uuid: string; id: string }[]
}

const Organization = ({ data }: OrganizationProps) => {
  const dispatch = useAppDispatch()
  const { uuid, parentCategory } = useAppSelector(
    (state) => state.categories.category
  )
  const options = useMemo<{ label: string; value: string }[]>(() => {
    if (uuid as string) {
      if (data) {
        const list = data.filter(
          (category) => category.uuid !== (uuid as string)
        )

        return list.map((category) => ({
          label: category.name,
          value: category.id
        }))
      }
      return []
    }
    return data.map((category) => ({
      label: category.name,
      value: category.id
    }))
  }, [uuid, data])

  return (
    <div className="edit__category__organization cm-border">
      <div className="mt-0">
        <div>
          <label
            htmlFor="category"
            className="edit__category__organization__label"
          >
            Parent Category
          </label>
          <p
            className="font-xs opacity-50"
            style={{
              fontSize: '12px'
            }}
          >
            Select a Parent Category, if you want this category to be a child
          </p>
          <Select
            className="mt-5"
            classNamePrefix="select__inner"
            options={options || []}
            value={
              data &&
              parentCategory &&
              options.filter((cat) => cat.value === parentCategory)[0]
            }
            name="category"
            onChange={(e) => {
              // Single, non-clearable select: only a chosen option is reported
              if (!e) return
              dispatch(
                updateCategoryField({
                  fieldName: 'parentCategory',
                  value: e.value as string
                })
              )
            }}
            placeholder={'Select a category'}
          />
        </div>
      </div>
    </div>
  )
}

export default Organization
