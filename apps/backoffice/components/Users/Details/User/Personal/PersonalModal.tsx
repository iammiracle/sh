import type { FC } from 'react'
import { Modal, Tabs } from 'antd'
import Image from 'next/image'
import PreferencesContainer from '../../Containers/PreferencesContainer'
import PersonalForm from './PersonalForm'

export { AddressForm } from './AddressForm'

const PersonalModal: FC<{
  visible: boolean
  handleUpdate: () => void
  handleCancel: () => void
  handleClose: () => void
  loading: boolean
}> = ({ visible, handleCancel, loading, handleUpdate, handleClose }) => {
  return (
    <div className="personal__modal__container">
      <Modal
        title={<h3 className="text-md font-bold pt-4">Update Profile</h3>}
        open={visible}
        centered={true}
        onCancel={handleClose}
        closeIcon={
          <button className="relative top-4 right-1">
            <Image
              src="/store/static-assets/icons/close.png"
              alt="Close"
              height={14}
              width={14}
            />
          </button>
        }
        className="personal__modal"
        width={600}
        styles={{ body: { minHeight: '300px' } }}
        footer={null}
      >
        <Tabs
          defaultActiveKey="1"
          items={[
            {
              key: '1',
              label: <h6 className="font-base">Personal</h6>,
              children: (
                <PersonalForm
                  loading={loading}
                  handleUpdate={handleUpdate}
                  handleCancel={handleCancel}
                />
              )
            },
            // {
            //   key: '2',
            //   label: <h6 className="font-base">Address</h6>,
            //   children: (
            //     <AddressForm
            //       loading={loading}
            //       handleUpdate={handleUpdate}
            //       handleCancel={handleCancel}
            //     />
            //   )
            // },
            {
              key: '3',
              label: <h6 className="font-base">Preferences</h6>,
              children: (
                <PreferencesContainer
                  loading={loading}
                  handleUpdate={handleUpdate}
                  handleCancel={handleCancel}
                />
              )
            }
          ]}
        />
      </Modal>
    </div>
  )
}

export default PersonalModal
