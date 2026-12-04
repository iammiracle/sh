import type { ComponentProps, ComponentType, CSSProperties } from 'react'
import {
  AppstoreOutlined,
  BellOutlined,
  CameraOutlined,
  CheckCircleOutlined,
  CheckOutlined,
  CloseOutlined,
  ContainerOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  DeleteOutlined,
  DollarOutlined,
  DownOutlined,
  EditOutlined,
  EllipsisOutlined,
  EyeOutlined,
  FileTextOutlined,
  FilterOutlined,
  InboxOutlined,
  LeftOutlined,
  MailOutlined,
  MenuOutlined,
  MessageOutlined,
  PictureOutlined,
  PlusOutlined,
  ReloadOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  SettingOutlined,
  ShareAltOutlined,
  ShoppingCartOutlined,
  StopOutlined,
  TeamOutlined,
  TruckOutlined,
  UpOutlined,
  UserOutlined,
  WarningOutlined
} from '@ant-design/icons'

type AntIcon = ComponentType<ComponentProps<typeof EyeOutlined>>

const ICONS = {
  dashboard: DashboardOutlined,
  customers: TeamOutlined,
  orders: ShoppingCartOutlined,
  products: AppstoreOutlined,
  settings: SettingOutlined,
  user: UserOutlined,
  eye: EyeOutlined,
  edit: EditOutlined,
  delete: DeleteOutlined,
  close: CloseOutlined,
  search: SearchOutlined,
  mail: MailOutlined,
  message: MessageOutlined,
  bell: BellOutlined,
  camera: CameraOutlined,
  cart: ShoppingCartOutlined,
  cash: DollarOutlined,
  invoice: FileTextOutlined,
  bill: ContainerOutlined,
  payment: CreditCardOutlined,
  sales: ShareAltOutlined,
  media: PictureOutlined,
  check: CheckOutlined,
  checkCircle: CheckCircleOutlined,
  right: RightOutlined,
  down: DownOutlined,
  left: LeftOutlined,
  up: UpOutlined,
  plus: PlusOutlined,
  menu: MenuOutlined,
  more: EllipsisOutlined,
  filter: FilterOutlined,
  security: SafetyCertificateOutlined,
  suspend: StopOutlined,
  warning: WarningOutlined,
  reload: ReloadOutlined,
  truck: TruckOutlined,
  timelinePlaced: ShoppingCartOutlined,
  timelinePacked: InboxOutlined,
  timelineShipped: TruckOutlined,
  timelineDelivered: CheckCircleOutlined
} satisfies Record<string, AntIcon>

export type IconName = keyof typeof ICONS

interface AppIconProps {
  name: IconName
  alt?: string
  width?: number
  height?: number
  className?: string
  style?: CSSProperties
}

/**
 * Renders an Ant Design icon (MIT) as a drop-in replacement for the template's
 * PNG icon set. It inherits `color`, so active/inactive states are styled by
 * the surrounding element instead of shipping one image per state.
 */
const AppIcon = ({ name, alt, width, height, className, style }: AppIconProps) => {
  const Icon = ICONS[name]

  return (
    <Icon
      aria-label={alt}
      className={className}
      style={{ fontSize: width ?? height ?? '1em', lineHeight: 1, ...style }}
    />
  )
}

export default AppIcon
