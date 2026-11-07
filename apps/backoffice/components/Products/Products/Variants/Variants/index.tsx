import React from 'react'
import VariantsContainer from '../Containers'

const VariantsComponent = () => {
  return (
    <div className="product__options cm-border">
      <h3 className="product__options__heading">Variants</h3>
      <p className="font-xs text-[12px] my-4">
        This product might have variants such as size, color.
      </p>
      <div className="my-5 w-full">{<VariantsContainer />}</div>
    </div>
  )
}

export default VariantsComponent
