import Featured from './FeaturedProducts/Featured'
import GeneralInfo from './GeneralInfo'
import Header from './Header'
import UploadPhotos from './UploadPhotos'
import Router from 'next/router'

interface CollectionsEditProps {
  handleSave: () => void
  loading: boolean
  buttonName?: string
}

const CollectionsEdit = ({
  handleSave,
  buttonName,
  loading
}: CollectionsEditProps) => {
  return (
    <div className="collections__edit">
      <div className="pt-12">
        <Header onSave={handleSave} loading={loading} buttonName={buttonName} />
      </div>
      <div className="w-full mt-5">
        <div className="collections__edit__body">
          <div className="collections__edit__body__left">
            <GeneralInfo />
            {Router.pathname === '/collection/edit' && <Featured />}
          </div>
          <div className="collections__edit__body__right">
            {/* Temporarily remove availability from the ui */}
            {/* <Availability /> */}
            <UploadPhotos />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CollectionsEdit
