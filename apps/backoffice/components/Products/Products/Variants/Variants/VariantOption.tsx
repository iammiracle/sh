import Message from '@/components/Common/Message'
import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import {
  openProductVariantModal,
  removeProductOption,
  setProductAttrValues
} from '@/redux/products/products.reducer'

import VariantAttrContainer from '../Containers/VariantAttrContainer'
import VariantAttrValuesContainer from '../Containers/VariantAttrValuesContainer'

interface OptionProps {
  optionId: string
  loading?: boolean
  localOption: boolean
  name: string
}
const VariantOption = ({ optionId, localOption, name }: OptionProps) => {
  const dispatch = useAppDispatch()
  const { attrValues, editAttrVal } = useAppSelector(
    (state) => state.products.variants
  )

  const handleDelete = () => {
    if (
      localOption ||
      attrValues?.filter((attrVal) => attrVal.attrId === optionId).length === 0
    ) {
      return dispatch(
        removeProductOption({
          optionId
        })
      )
    }

    dispatch(
      setProductAttrValues({
        editAttr: true,
        attrValues:
          attrValues?.filter((attrVal) => attrVal.attrId !== optionId) || []
      })
    )

    dispatch(
      removeProductOption({
        optionId
      })
    )
  }

  const handleVariantModal = () => {
    if (editAttrVal) {
      return Message.warn('Please save current changes!')
    }
    if (attrValues?.length === 0) {
      return Message.error('No variants added yet!')
    }
    dispatch(openProductVariantModal({ optionId }))
  }

  return (
    <div className="w-full variants__options flex items-center justify-between border-b border-border py-3">
      <span className="w-[30%] my-2 ">
        <VariantAttrContainer name={name} optionId={optionId} />
      </span>
      <div className="flex justify-between   w-[70%]">
        <span className="w-full max-w-[80%] mx-2">
          <VariantAttrValuesContainer
            localOption={localOption}
            optionId={optionId}
          />
        </span>

        <span className="flex items-center w-[20%]">
          <svg
            onClick={handleVariantModal}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 hover:cursor-pointer "
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125"
            />
          </svg>
          <svg
            onClick={handleDelete}
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 hover:cursor-pointer ml-3"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
            />
          </svg>
        </span>
      </div>
    </div>
  )
}

export default VariantOption
