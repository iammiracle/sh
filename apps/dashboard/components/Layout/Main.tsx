import { createContext, Dispatch, ReactNode, useEffect, useState } from 'react'
import ProfileHeader from '../Common/ProfileHeader'
import Sidebar from '../Sidebar/Sidebar'
import Head from 'next/head'
import { useAppSelector } from '@/redux/hooks/hooks'
import { message } from 'antd'

type MainContextProps = {
  showSidebar: boolean
  setShowSidebar: Dispatch<boolean>
}

export const MainLayoutContext = createContext<MainContextProps>({
  showSidebar: true,
  setShowSidebar: () => {}
})

export default function MainLayout({ children }: { children: ReactNode }) {
  const [showSidebar, setShowSidebar] = useState(false)
  const favicon = useAppSelector((state) => state.business.sitesettings.favicon)
  console.log('Rendering')

  /**
   * Clear any loading messages from other pages.
   */
  useEffect(() => {
    message.destroy()
  }, [])
  return (
    <>
      <Head>
        <link
          rel="icon"
          href={favicon?.url || '/store/static-assets/favicon.png'}
          type="image/png"
        />
      </Head>

      <MainLayoutContext.Provider
        value={{
          showSidebar,
          setShowSidebar
        }}
      >
        <Sidebar />
        <div className="relative lg:ml-56 bg-bg">
          <ProfileHeader />
          <div className="relative top-[54.5px]">{children}</div>
        </div>
      </MainLayoutContext.Provider>
    </>
  )
}
