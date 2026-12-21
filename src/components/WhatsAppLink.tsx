import { wa } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

type Props = {
  topic?: string;
  children?: React.ReactNode;
  className?: string;
  icon?: boolean;
};

/** Every enquiry on the site goes through this link, so tracking can hook into [data-wa]. */
export function WhatsAppLink({ topic, children = "WhatsApp us", className = "btn btn-dark", icon = true }: Props) {
  return (
    <a href={wa(topic)} target="_blank" rel="noopener" data-wa={topic ?? "general"} className={className}>
      {icon && <WhatsAppIcon />}
      <span>{children}</span>
    </a>
  );
}
