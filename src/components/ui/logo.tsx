import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "dark" | "light";
  priority?: boolean;
  compact?: boolean;
};

/**
 * Full brand lock-up. The light variant recolours the navy wordmark to white
 * so it can sit directly on the dark footer without a white plate.
 */
export function Logo({ variant = "dark", priority, compact }: LogoProps) {
  const light = variant === "light";
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center rounded-xl"
      aria-label="Instant Services 247 home"
    >
      <Image
        src={
          light
            ? "/images/instant-services-247-logo-light.png"
            : "/images/instant-services-247-logo.png"
        }
        alt="Instant Services 247 — fast, reliable, professional electricians"
        width={1400}
        height={400}
        className={
          compact
            ? "h-8 w-auto sm:h-9"
            : "h-10 w-auto sm:h-12"
        }
        priority={priority}
      />
    </Link>
  );
}
