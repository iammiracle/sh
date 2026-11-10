import SelectInput from '@/components/Common/SelectInput'
import TextInput from '@/components/Common/TextInput'
import Checkbox from 'antd/lib/checkbox/Checkbox'
import Modal from 'antd/lib/modal/Modal'
import React from 'react'
import Image from 'next/image'
import { ILocalShippingOption } from '@/redux/types/shipping'

interface Props {
  modalOpen: boolean
  handleModalClose: () => void
  option: ILocalShippingOption
  handleEdit: (option: ILocalShippingOption) => void
  handleSave: () => void
  loading: boolean
}
const ShippingModal = ({
  handleModalClose,
  modalOpen,
  handleSave,
  loading,
  handleEdit,
  option
}: Props) => {
  return (
    <Modal
      className="shipping__modal"
      centered={true}
      closeIcon={
        <button className="relative top-4 right-1">
          <Image
            src="/store/static-assets/icons/close.png"
            alt="Close"
            height={14}
            width={14}
          />
        </button>
      }
      width={600}
      styles={{ body: { minHeight: '300px' } }}
      footer={null}
      open={modalOpen}
      onCancel={handleModalClose}
      title={<h3 className="text-md font-bold pt-4">Shipping Option</h3>}
    >
      <TextInput
        placeholder="Enter name"
        name="name"
        labelTitle={'Name'}
        value={option.name || ''}
        onChange={(e) => {
          console.log({ ...option, name: e.target.value })
          handleEdit({ ...option, name: e.target.value })
        }}
      />

      <div className="flex justify-between gap-5 mt-7 w-full ">
        <div className="w-full">
          <TextInput
            name="price"
            value={option.price || 0}
            labelTitle={'Price'}
            type="number"
            placeholder="Enter price"
            onChange={(e) => {
              // The input's string value is stored as-is in the number-typed price
              handleEdit({
                ...option,
                price: e.target.value as unknown as number
              })
            }}
          />
        </div>

        <div className="    w-full">
          <SelectInput
            name="shippingType"
            style={{
              container: (styles) => ({ ...styles, height: '47px' }),
              control: (styles) => ({ ...styles, height: '47px' })
            }}
            onChange={(e) => {
              handleEdit({ ...option, shippingType: e.value })
            }}
            labelTitle={'Shipping type'}
            placeholder="Choose shipping type"
            options={[
              { value: 'SHIPPING', label: 'Shipping' },
              { value: 'FLAT_RATE', label: 'Flat rate' },
              { value: 'BASED_ON_CONDITIONS', label: ' Based on Conditions' }
            ]}
            value={option.shippingType}
          />
        </div>
      </div>

      <div className="mt-7">
        <label
          htmlFor="Description"
          className="text-primary-blue_dark_1 mb-4 block font-sm"
        >
          Comments
        </label>
        <textarea
          name="description"
          rows={4}
          value={option.comments || ''}
          onChange={(e) => {
            handleEdit({ ...option, comments: e.target.value })
          }}
          className="w-full p-6 cm-border rounded-lg font-base"
          placeholder="Enter some comments"
        />
      </div>
      <div className="mt-7 flex items-center gap-2 ">
        <Checkbox
          onChange={() => {
            handleEdit({
              ...option,
              visibleOnCheckout: !option.visibleOnCheckout
            })
          }}
          checked={option.visibleOnCheckout}
        />

        <label htmlFor="">Visible on checkout</label>
      </div>

      <div className="shipping__form__btn mt-7 pb-4 ">
        <button
          disabled={loading}
          onClick={handleSave}
          className="shipping__form__submit"
        >
          Save
        </button>
        <button
          disabled={loading}
          onClick={handleModalClose}
          className="shipping__form__cancel ml-6"
        >
          Cancel
        </button>
      </div>
    </Modal>
  )
}

export default ShippingModal
