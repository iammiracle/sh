import Image from 'next/image'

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
          <Image
            src="/store/static-assets/icons/check-light.png"
            alt={checkAlt}
            height={16}
            width={16}
            style={{ objectFit: 'contain' }}
          />
        ) : onActivate ? (
          <div className="hover:cursor-pointer" onClick={onActivate}>
            <Image
              src="/store/static-assets/icons/check-dark.png"
              alt={checkAlt}
              height={16}
              width={16}
              style={{ objectFit: 'contain' }}
            />
          </div>
        ) : (
          <Image
            src="/store/static-assets/icons/check-dark.png"
            alt={checkAlt}
            height={16}
            width={16}
            style={{ objectFit: 'contain' }}
          />
        )}
      </div>
    </div>
  )
}

export default TimelineStepContent
