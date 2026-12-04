import type { ComponentType, SVGProps } from "react";
import {
  ArrowsRightLeftIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  CheckBadgeIcon,
  CreditCardIcon,
  DocumentTextIcon,
  LifebuoyIcon,
  MagnifyingGlassIcon,
  ShareIcon,
  ShoppingBagIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

type HeroIcon = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS = {
  socialNetwork: ShareIcon,
  verified: CheckBadgeIcon,
  seo: MagnifyingGlassIcon,
  support: LifebuoyIcon,
  community: UserGroupIcon,
  onlineStore: ShoppingBagIcon,
  channels: ArrowsRightLeftIcon,
  analytics: ChartBarIcon,
  customerService: ChatBubbleLeftRightIcon,
  store: ShoppingBagIcon,
  payment: CreditCardIcon,
  invoice: DocumentTextIcon,
} satisfies Record<string, HeroIcon>;

export type IconName = keyof typeof ICONS;

interface AppIconProps {
  name: IconName;
  className?: string;
}

/**
 * Renders a Heroicons outline icon (MIT) in place of the template's PNG icons.
 * The icon inherits `color` from its parent.
 */
const AppIcon = ({ name, className = "h-6 w-6" }: AppIconProps) => {
  const Icon = ICONS[name];

  return <Icon aria-hidden="true" className={className} />;
};

export default AppIcon;
