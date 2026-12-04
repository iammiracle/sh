import Router from 'next/router'
import AppIcon from '@/components/Common/AppIcon'

const Goback = () => {
  return (
    <div className="cm__goback">
      <button onClick={() => Router.back()}>
        <AppIcon name="left" />
        <span className="font-xs ml-5">Back</span>
      </button>
    </div>
  )
}

export default Goback
