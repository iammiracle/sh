import CustomCollapse from '@/components/Common/CustomCollapse'
import AppIcon from '@/components/Common/AppIcon'

const NewMeta = () => {
  return (
    <div className="edit__category__new__meta cm-border">
      <CustomCollapse title="Meta Data">
        <p
          className="font-xs opacity-50"
          style={{
            fontSize: '12px'
          }}
        >
          No metadata created for this element. Use the button below to add new
          metadata field
        </p>

        <div className="mt-7">
          <button className="font-xs text-primary-blue_dark_2 text-right mb-1">
            <AppIcon name="plus" className="mr-2" />
            <span>Add Field</span>
          </button>
        </div>
      </CustomCollapse>
    </div>
  )
}

export default NewMeta
