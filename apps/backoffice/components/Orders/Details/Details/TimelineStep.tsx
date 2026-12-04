import AppIcon from '@/components/Common/AppIcon'

interface TimelineStepContentProps {
  title: string
  passed: boolean
  checkAlt: string
  onActivate?: () => void
}

const TimelineStepContent = ({
  title,
  passed,
  checkAlt,
  onActivate
}: TimelineStepContentProps) => {
  return (
    <div className="ml-4 relative -top-2 flex items-center  h-11">
      <div className="flex items-center    ">
        <h4 className="font-base text-primary-blue_dark_1">{title}</h4>
      </div>
      <div className="ml-3 pt-1">
        {passed ? (
          <AppIcon
            name="check"
            alt={checkAlt}
            height={16}
            width={16}
            className="text-primary-cyan-500"
          />
        ) : onActivate ? (
          <div className="hover:cursor-pointer" onClick={onActivate}>
            <AppIcon
              name="check"
              alt={checkAlt}
              height={16}
              width={16}
              className="text-primary-grey_light"
            />
          </div>
        ) : (
          <AppIcon
            name="check"
            alt={checkAlt}
            height={16}
            width={16}
            className="text-primary-grey_light"
          />
        )}
      </div>
    </div>
  )
}

export default TimelineStepContent
