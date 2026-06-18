import Link from "next/link";
import { Phone, ChatCircleText } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/lib/content";

/**
 * StickyCallBar — mobile-only fixed bottom bar. The #1 HVAC conversion lever:
 * one tap from calling on every page.
 */
export function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-white/10 lg:hidden">
      <a
        href={business.phoneHref}
        className="flex items-center justify-center gap-2 bg-red py-3.5 text-sm font-semibold text-white"
      >
        <Phone weight="fill" className="size-5" />
        Call Now
      </a>
      <Link
        href="/contact"
        className="flex items-center justify-center gap-2 bg-navy py-3.5 text-sm font-semibold text-white"
      >
        <ChatCircleText weight="fill" className="size-5" />
        Get Quote
      </Link>
    </div>
  );
}
