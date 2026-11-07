import TextInput from '@/components/Common/TextInput'
import CustomCollapse from '@/components/Common/CustomCollapse'
import { useAppDispatch } from '@/redux/hooks/hooks'
import { ActionCreatorWithPayload } from '@reduxjs/toolkit'

interface FormSeoProps {
  pageTitle: string
  metaDescription: string
  action: ActionCreatorWithPayload<
    {
      value: any
      fieldName: string
    },
    string
  >
}

const FormSeo = ({ action, pageTitle, metaDescription }: FormSeoProps) => {
  const dispatch = useAppDispatch()

  return (
    <div className="common__form__seo w-full">
      <CustomCollapse title="SEO Optimization">
        <p
          className="font-xs opacity-50"
          style={{
            fontSize: '12px'
          }}
        >
          Provide information that will help bring your business to the top of
          search engines.
        </p>

        <div className="mt-7">
          <TextInput
            labelTitle="Title"
            name="pageTitle"
            value={pageTitle as string}
            onChange={(e) => {
              dispatch(
                action({
                  fieldName: 'pageTitle',
                  value: e.target.value
                })
              )
            }}
            onBlur={() => {}}
          />
          <div className="mt-5">
            <label
              htmlFor="metaDescription"
              className="text-primary-blue_dark_1 mb-4 block font-xs"
            >
              Meta Description
            </label>
            <textarea
              name="metaDescription"
              rows={3}
              className="w-full p-6 cm-border rounded-lg font-base"
              value={metaDescription as string}
              onChange={(e) => {
                dispatch(
                  action({
                    fieldName: 'metaDescription',
                    value: e.target.value
                  })
                )
              }}
            />
          </div>
        </div>
      </CustomCollapse>
    </div>
  )
}

export default FormSeo
