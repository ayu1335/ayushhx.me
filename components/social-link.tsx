import type { TablerIcon } from "@tabler/icons-react";
import { LinkPreview } from "@/components/ui/link-preview";

export function SocialLink({
  href,
  label,
  Icon,
  className,
}: {
  href: string;
  label: string;
  Icon: TablerIcon;
  className: string;
}) {
  return (
    <LinkPreview url={href} label={label} className={className}>
      <Icon aria-hidden size={20} stroke={1.65} />
    </LinkPreview>
  );
}
