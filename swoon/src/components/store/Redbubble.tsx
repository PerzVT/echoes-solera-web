import { ExternalLink } from "lucide-react";
import { buttonStyles } from "@/components/ui/styles";
import { store } from "@/data/store";

export function BuyOnRedbubble({ productName, className = "" }: { productName: string; className?: string }) {
  return (
    <a
      href={store.redbubbleUrl}
      target="_blank"
      rel="noopener"
      aria-label={`Buy ${productName} on Redbubble (opens in a new tab)`}
      className={`${buttonStyles.primary} ${className}`}
    >
      Buy on Redbubble
      <ExternalLink aria-hidden className="size-4" />
    </a>
  );
}
