import { useEffect, useState } from 'react'
import Image from 'next/image'
import { Timeline } from 'antd'

export const Status = {
  PACKED: 3,
  SHIPPED: 4,
  DELIVERED: 5,
  CONFIRMED: 1,
  DRAFT: 0,
  CANCELED: -1,
  RETURNED: -2
}

interface OrderTimeLine {
  orderStatus:
    | 'PACKED'
    | 'SHIPPED'
    | 'DELIVERED'
    | 'CONFIRMED'
    | 'DRAFT'
    | 'CANCELED'
    | 'RETURNED'

  handleUpdateOrder: (status: string) => void
}

const OrderTimeline = ({ orderStatus, handleUpdateOrder }: OrderTimeLine) => {
  const [status, setStatus] = useState<number>(Status.DRAFT)
  useEffect(() => {
    setStatus(Status[orderStatus])
  }, [orderStatus])

  return (
    <div className="order__timeline px-8 py-12 pb-8">
      <h3 className="order__timeline__heading text-primary-blue_dark_1 mb-10">
        Order History
      </h3>
      <Timeline>
        <Timeline.Item
          dot={
            <>
              {status >= Status.DRAFT && (
                <Image
                  src="/store/static-assets/icons/timeline/placed-light.png"
                  alt="Order Placed"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </>
          }
        >
          <div className="ml-4 relative -top-2 flex items-center  h-11">
            <div className="flex items-center    ">
              <h4 className="font-base text-primary-blue_dark_1 ">
                Order Placed
              </h4>
              {/* <p className="font-xs mt-1">25 July 2022</p> */}
            </div>
            <div className="ml-3 pt-1">
              {status >= Status.DRAFT ? (
                <Image
                  src="/store/static-assets/icons/check-light.png"
                  alt="Placed"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <Image
                  src="/store/static-assets/icons/check-dark.png"
                  alt="Placed"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <>
              {status > Status.DRAFT ? (
                <div className="flex items-center justify-center bg-primary-blue_light_2 min-h-[50px] min-w-[50px] rounded-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-cash text-primary-cyan-500 opacity-30 min-h-[32px] min-w-[32px] "
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    <path d="M0 4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V6a2 2 0 0 1-2-2H3z" />
                  </svg>
                </div>
              ) : (
                <div className="flex items-center justify-center bg-primary-grey/25  min-h-[50px] min-w-[50px] rounded-md">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    className="bi bi-cash text-primary-grey_light/50 min-h-[32px] min-w-[32px] "
                    viewBox="0 0 16 16"
                  >
                    <path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                    <path d="M0 4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1V4zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V6a2 2 0 0 1-2-2H3z" />
                  </svg>
                </div>
              )}
            </>
          }
        >
          <div className="ml-4 relative -top-2 flex items-center  h-11">
            <div className="flex items-center    ">
              <h4 className="font-base text-primary-blue_dark_1  ">
                Order Confirmed
              </h4>
              {/* <p className="font-xs mt-1">25 July 2022</p> */}
            </div>
            <div className="ml-3 pt-1">
              {status > Status.DRAFT ? (
                <Image
                  src="/store/static-assets/icons/check-light.png"
                  alt="Placed"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <Image
                  src="/store/static-assets/icons/check-dark.png"
                  alt="Placed"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </div>
          </div>
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <>
              {status > Status.CONFIRMED ? (
                <Image
                  src="/store/static-assets/icons/timeline/packed-light.png"
                  alt="Order Packed"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <Image
                  src="/store/static-assets/icons/timeline/packed-dark.png"
                  alt="Order Packed"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </>
          }
        >
          <div className="ml-4 relative -top-2 flex items-center  h-11">
            <div className="flex items-center    ">
              <h4 className="font-base text-primary-blue_dark_1">
                Order Packed
              </h4>
              {/* <p className="font-xs mt-1">28 July 2022</p> */}
            </div>
            <div className="ml-3 pt-1">
              {status > Status.CONFIRMED ? (
                <Image
                  src="/store/static-assets/icons/check-light.png"
                  alt="Packed"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <div
                  className="hover:cursor-pointer"
                  onClick={() => {
                    if (status < Status.CONFIRMED) {
                      return
                    }
                    handleUpdateOrder('packed')
                  }}
                >
                  <Image
                    src="/store/static-assets/icons/check-dark.png"
                    alt="Packed"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
            </div>
          </div>
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <>
              {status > Status.PACKED ? (
                <Image
                  src="/store/static-assets/icons/timeline/shipped-light.png"
                  alt="Order Shipped"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <Image
                  src="/store/static-assets/icons/timeline/shipped-dark.png"
                  alt="Order Shipped"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </>
          }
        >
          <div className="ml-4 relative -top-2 flex items-center  h-11">
            <div className="flex items-center    ">
              <h4 className="font-base text-primary-blue_dark_1">Shipped</h4>
              {/* <p className="font-xs mt-1">30 July 2022</p> */}
            </div>
            <div className="ml-3 pt-1">
              {status > Status.PACKED ? (
                <Image
                  src="/store/static-assets/icons/check-light.png"
                  alt="Shipped"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <div
                  className="hover:cursor-pointer"
                  onClick={() => {
                    if (status < Status.PACKED) {
                      return
                    }
                    handleUpdateOrder('shipped')
                  }}
                >
                  <Image
                    src="/store/static-assets/icons/check-dark.png"
                    alt="Shipped"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
            </div>
          </div>
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <>
              {status > Status.SHIPPED ? (
                <Image
                  src="/store/static-assets/icons/timeline/delivered-light.png"
                  alt="Order Delivered"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <Image
                  src="/store/static-assets/icons/timeline/delivered-dark.png"
                  alt="Order Delivered"
                  height={50}
                  width={50}
                  style={{ objectFit: 'contain' }}
                />
              )}
            </>
          }
        >
          <div className="ml-4 relative -top-2 flex items-center  h-11">
            <div className="flex items-center    ">
              <h4 className="font-base text-primary-blue_dark_1">Delivered</h4>
              {/* <p className="font-xs mt-1">31 July 2022</p> */}
            </div>
            <div className="ml-3 pt-1">
              {status > Status.SHIPPED ? (
                <Image
                  src="/store/static-assets/icons/check-light.png"
                  alt="Delivered"
                  height={16}
                  width={16}
                  style={{ objectFit: 'contain' }}
                />
              ) : (
                <div
                  className="hover:cursor-pointer"
                  onClick={() => {
                    if (status < Status.SHIPPED) {
                      return
                    }

                    handleUpdateOrder('delivered')
                  }}
                >
                  <Image
                    src="/store/static-assets/icons/check-dark.png"
                    alt="Delivered"
                    height={16}
                    width={16}
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              )}
            </div>
          </div>
        </Timeline.Item>
      </Timeline>
    </div>
  )
}

export default OrderTimeline
