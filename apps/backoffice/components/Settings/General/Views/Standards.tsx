import SelectInput from '@/components/Common/SelectInput'

import React from 'react'

interface Props {
  handleUpdate: (value: string) => void
  loading: boolean
  handleSave: () => void
  timezone: string
  timezones: {
    label: string
    value: string
  }[]
}

const Standards = ({
  timezone,
  timezones,
  handleSave,
  handleUpdate,
  loading
}: Props) => {
  return (
    <div className="settings__tab cm-border-left">
      <div className="">
        <label className="settings__tab__label">Standards and formats</label>
        <p className="font-xs ">
          Standards and formats are used to calculate product prices, shipping
          weights, and order times.
        </p>
      </div>

      <div className="settings__tab__header ">
        <h6
          className="font-xs"
          style={{
            fontSize: '11.6px',
            color: '#848B95'
          }}
        >
          BASIC INFO
        </h6>
      </div>

      <div className="settings__tab__form">
        <div className="w-full">
          <SelectInput
            labelTitle="Timezone"
            value={timezone}
            placeholder="Select your timezone"
            options={timezones}
            loading={timezones.length === 0}
            name="timezones"
            onChange={(e) => {
              handleUpdate(e.value)
            }}
          />
        </div>
        {/* <div className="w-full">
          <SelectInput
            labelTitle="Theme color"
            value={''}
            placeholder="Select your timezone"
            options={[{ label: 'green', value: 'green' }]}
            name="timezones"
            onChange={() => {
              //   dispatch(
              //     updateBusinessField({
              //       fieldName: 'timezone',
              //       value: e.value as string
              //     })
              //   )
            }}
          />{' '}
        </div> */}
      </div>
      {/* <div>
      <TextInput
        labelTitle="Unit System"
        name="unitSystem"
        placeholder="Enter unit system"
        value={unitSystem || ''}
        onChange={() => {
          dispatch(
            updateBusinessField({
              fieldName: 'unitSystem',
              value: e.target.value as string
            })
          )
        }}
      />
    </div>
    <div>
      <TextInput
        labelTitle="Default weight unit"
        name="weightUnit"
        placeholder="Enter weight unit"
        value={defaultWeightUnit || ''}
        onChange={() => {
          dispatch(
            updateBusinessField({
              fieldName: 'defaultWeightUnit',
              value: e.target.value as string
            })
          )
        }}
      />
    </div> */}
      <div className="settings__tab__btn  ">
        <button disabled={loading} onClick={handleSave} className="">
          Save
        </button>
      </div>
    </div>
  )
}

export default Standards
