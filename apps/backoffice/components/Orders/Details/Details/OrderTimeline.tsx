import { Timeline } from 'antd'
import AppIcon from '@/components/Common/AppIcon'
import type { IconName } from '@/components/Common/AppIcon'
import TimelineStepContent from './TimelineStep'
import { Status, type OrderTimeLineProps } from './OrderTimeline.status'

export { Status } from './OrderTimeline.status'
export type { OrderStatus } from './OrderTimeline.status'

const TimelineDot = ({ icon, reached }: { icon: IconName; reached: boolean }) => (
  <div
    className={`flex items-center justify-center min-h-[50px] min-w-[50px] rounded-md ${
      reached
        ? 'bg-primary-blue_light_2 text-primary-cyan-500'
        : 'bg-primary-grey/25 text-primary-grey_light/50'
    }`}
  >
    <AppIcon name={icon} width={32} height={32} />
  </div>
)

const OrderTimeline = ({
  orderStatus,
  handleUpdateOrder
}: OrderTimeLineProps) => {
  const status: number = Status[orderStatus]

  return (
    <div className="order__timeline px-8 py-12 pb-8">
      <h3 className="order__timeline__heading text-primary-blue_dark_1 mb-10">
        Order History
      </h3>
      <Timeline>
        <Timeline.Item
          dot={
            <TimelineDot
              icon="timelinePlaced"
              reached={status >= Status.DRAFT}
            />
          }
        >
          <TimelineStepContent
            title="Order Placed"
            passed={status >= Status.DRAFT}
            checkAlt="Placed"
          />
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={<TimelineDot icon="cash" reached={status > Status.DRAFT} />}
        >
          <TimelineStepContent
            title="Order Confirmed"
            passed={status > Status.DRAFT}
            checkAlt="Placed"
          />
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <TimelineDot
              icon="timelinePacked"
              reached={status > Status.CONFIRMED}
            />
          }
        >
          <TimelineStepContent
            title="Order Packed"
            passed={status > Status.CONFIRMED}
            checkAlt="Packed"
            onActivate={() => {
              if (status < Status.CONFIRMED) {
                return
              }
              handleUpdateOrder('packed')
            }}
          />
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <TimelineDot
              icon="timelineShipped"
              reached={status > Status.PACKED}
            />
          }
        >
          <TimelineStepContent
            title="Shipped"
            passed={status > Status.PACKED}
            checkAlt="Shipped"
            onActivate={() => {
              if (status < Status.PACKED) {
                return
              }
              handleUpdateOrder('shipped')
            }}
          />
        </Timeline.Item>
        <br />
        <Timeline.Item
          dot={
            <TimelineDot
              icon="timelineDelivered"
              reached={status > Status.SHIPPED}
            />
          }
        >
          <TimelineStepContent
            title="Delivered"
            passed={status > Status.SHIPPED}
            checkAlt="Delivered"
            onActivate={() => {
              if (status < Status.SHIPPED) {
                return
              }

              handleUpdateOrder('delivered')
            }}
          />
        </Timeline.Item>
      </Timeline>
    </div>
  )
}

export default OrderTimeline
