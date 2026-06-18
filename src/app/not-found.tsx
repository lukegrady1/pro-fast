import Link from "next/link";
import { House, Phone } from "@phosphor-icons/react/dist/ssr";
import { business } from "@/lib/content";

export default function NotFound() {
  return (
    <section className="brushed-metal relative flex min-h-[70vh] items-center overflow-hidden bg-navy-deep">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-red/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-2xl px-5 py-24 text-center lg:px-8">
        <p className="font-display text-7xl font-extrabold text-red sm:text-8xl">
          404
        </p>
        <h1 className="h2-section mt-4 text-white">
          This run doesn&apos;t connect.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-[#E7EBF1]">
          The page you&apos;re after isn&apos;t here — but we can still help.
          Head back home or give us a call.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-sharp bg-red px-7 py-4 font-semibold text-white transition-colors hover:bg-red-dark"
          >
            <House weight="fill" className="size-5" />
            Back home
          </Link>
          <a
            href={business.phoneHref}
            className="inline-flex items-center justify-center gap-2 rounded-sharp border border-steel/50 px-7 py-4 font-semibold text-white transition-colors hover:bg-white/5"
          >
            <Phone weight="fill" className="size-5" />
            {business.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
