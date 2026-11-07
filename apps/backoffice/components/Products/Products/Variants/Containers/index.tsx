import { useAppSelector } from '@/redux/hooks/hooks'

import AddOption from '../Variants/VariantAddOption'
import VariantModal from '../Variants/VariantModal'
import VariantOption from '../Variants/VariantOption'

const OptionsContainer = () => {
  const { options } = useAppSelector((state) => state.products.variants)

  return (
    <div>
      <div>
        {options &&
          options.map((option, index) => (
            <VariantOption
              name={option.name || ''}
              localOption={option.localOption}
              optionId={option.id}
              key={index}
            />
          ))}
      </div>

      {options && options?.length < 4 && <AddOption />}

      <span>
        <VariantModal />
      </span>
    </div>
  )
}

export default OptionsContainer
