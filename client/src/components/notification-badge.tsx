import { Badge } from "@/components/ui/badge";

interface NotificationBadgeProps {
  count: number;
  className?: string;
}

export function NotificationBadge({ count, className = "" }: NotificationBadgeProps) {
  if (count === 0) return null;

  return (
    <Badge className={`notification-badge ${className}`}>
      {count > 99 ? "99+" : count}
    </Badge>
  );
}
