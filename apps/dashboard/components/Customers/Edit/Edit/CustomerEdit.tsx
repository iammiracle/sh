import Header from './Header'
import Location from './Location'
import Note from './Note'
import Overview from './Overview'
import Router from 'next/router'

interface CustomerEditProps {
  handleOnSave: () => void
  loading:boolean
}

const CustomerEdit = ({ handleOnSave ,loading}: CustomerEditProps) => {
  return (
    <div className="customer__edit">
      <div className="pt-12">
        <Header onSave={handleOnSave} loading={loading}/>
      </div>
      <div className="w-full mt-5">
        <div className="customer__edit__body">
          <div>
            <Overview />
            {Router.query.uuid && <Location />}
          </div>
          <Note />
        </div>
      </div>
    </div>
  )
}

export default CustomerEdit
