import InfoContainer from '../Containers/InfoContainer'
import Header from './Header'

import OrderTable from './OrderTable'
interface DetailsComponentProps {
  handleDelete: () => void
}

const DetailsComponent = ({ handleDelete }: DetailsComponentProps) => {
  return (
    <div className="mx-auto w-full">
      <div className="px-7 pt-6">
        <Header handleDelete={handleDelete} />
      </div>
      <div className="w-full p-7">
        <InfoContainer />
        <OrderTable />
      </div>
    </div>
  )
}

export default DetailsComponent
