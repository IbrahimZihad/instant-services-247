import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "dark" | "light";
  priority?: boolean;
  compact?: boolean;
};

export function Logo({ variant = "dark", priority, compact }: LogoProps) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-xl"
      aria-label="Instant Services 247 home"
    >
      <span
        className={
          light
            ? "grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-white/30"
            : "grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-white ring-1 ring-brand-900/10 sm:h-14 sm:w-14"
        }
      >
        <Image
          src="/images/instant-services-247-logo-light.png"
          alt="Instant Services 247 logo"
          width={112}
          height={112}
          className="h-full w-full object-contain"
          priority={priority}
        />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[1rem] font-extrabold tracking-tight sm:text-[1.15rem] ${
              light ? "text-white" : "text-ink"
            }`}
          >
            Instant Services <span className="text-brand-500">247</span>
          </span>
          <span
            className={`mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.19em] ${
              light ? "text-brand-200" : "text-ink-muted"
            }`}
          >
            24/7 Emergency Electricians
          </span>
        </span>
      )}
    </Link>
  );
}
