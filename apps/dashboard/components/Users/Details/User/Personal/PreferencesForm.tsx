import { useAppDispatch, useAppSelector } from '@/redux/hooks/hooks'
import { updateUserField } from '@/redux/users/users.reducer'
import SelectInput from '@/components/Common/SelectInput'
import { useEffect, useState } from 'react'

interface SelectProps {
  label: string
  value: string
}

interface PreferencesFormProps {
  handleUpdate: () => void
  handleCancel: () => void
  loading: boolean
  languages: SelectProps[]
  timezones: SelectProps[]
  dateFormats: SelectProps[]
}

const PreferencesForm = ({
  handleUpdate,
  handleCancel,
  loading,
  languages,
  timezones,
  dateFormats
}: PreferencesFormProps) => {
  const [options, setOptions] = useState<{
    timezones?: SelectProps[]
    languages?: SelectProps[]
    dateFormats?: SelectProps[]
  }>({
    timezones: [],
    languages: [],
    dateFormats: []
  })

  useEffect(() => {
    setOptions((prev) => ({
      ...prev,
      timezones,
      languages,
      dateFormats
    }))
  }, [timezones, languages, dateFormats])

  /**
   * Default values
   */
  const dispatch = useAppDispatch()
  const { language, dateFormat, timezone } = useAppSelector(
    (state) => state.users.user
  )

  /**
   * Format language
   */

  const [formattedLanguage, setFormattedLanguage] = useState<string>('')
  useEffect(() => {
    if (language) {
      const index = languages.findIndex((lang) => lang.value === language)
      setFormattedLanguage(languages[index].label)
    }
  }, [language])

  return (
    <form className="mt-5 personal__form">
      <div className="grid base:grid-cols-2 gap-5">
        <SelectInput
          labelTitle="Language"
          placeholder="Select your language"
          name="language"
          onChange={(e: any) => {
            dispatch(
              updateUserField({
                fieldName: 'language',
                value: e.value as string
              })
            )
          }}
          options={options.languages}
          value={formattedLanguage as string}
          loading={options.languages?.length === 0}
        />

        <SelectInput
          labelTitle="Date Format"
          placeholder="Select your date format"
          name="date format"
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'dateFormat',
                value: e.value as string
              })
            )
          }}
          options={options.dateFormats}
          value={dateFormat as string}
        />
      </div>
      <div className="grid base:grid-cols-2 gap-5 mt-5 base:mt-8">
        <SelectInput
          labelTitle="Timezone"
          placeholder="Select your timezone"
          name="timezone"
          onChange={(e) => {
            dispatch(
              updateUserField({
                fieldName: 'timezone',
                value: e.value as string
              })
            )
          }}
          options={options.timezones}
          value={timezone as string}
          loading={options.timezones?.length === 0}
        />
      </div>
      <div className="personal__form__btn mt-7 pb-4">
        <button
          className="personal__form__submit"
          type="button"
          onClick={handleUpdate}
          disabled={loading}
        >
          Update Profile
        </button>
        <button
          className="personal__form__cancel ml-6"
          type="button"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}

export default PreferencesForm
