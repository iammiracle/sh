import Image from 'next/image'

interface PersonalSectionHeaderProps {
  title: string
  className: string
  onEdit: () => void
}

const PersonalSectionHeader = ({
  title,
  className,
  onEdit
}: PersonalSectionHeaderProps) => {
  return (
    <header className={className}>
      <h6
        className="font-xs"
        style={{
          fontSize: '11.6px',
          color: '#848B95'
        }}
      >
        {title}
      </h6>
      <div className="user__personal__icon">
        <button onClick={onEdit}>
          <Image
            src="/store/static-assets/icons/pen.png"
            alt="Edit User"
            height={14}
            width={14}
          />
        </button>
      </div>
    </header>
  )
}

export default PersonalSectionHeader
