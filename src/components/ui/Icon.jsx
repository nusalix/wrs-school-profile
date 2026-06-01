import {
  Trophy,
  HeartHandshake,
  Sprout,
  CalendarHeart,
  Layers,
  BadgeCheck,
  Users,
  ClipboardList,
  Medal,
  HelpCircle,
} from 'lucide-react'

const map = {
  Trophy,
  HeartHandshake,
  Sprout,
  CalendarHeart,
  Layers,
  BadgeCheck,
  Users,
  ClipboardList,
  Medal,
}

/* Resolve an icon name (from data) to a lucide component. */
export default function Icon({ name, ...props }) {
  const Cmp = map[name] || HelpCircle
  return <Cmp {...props} />
}
