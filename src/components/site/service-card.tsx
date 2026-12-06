import Image from "next/image";
import Link from "next/link";
import type { PublicService } from "@/lib/content";
import { ArrowRightIcon } from "@/components/ui/icons";

export function ServiceCard({
  service,
  priority = false,
}: {
  service: PublicService;
  priority?: boolean;
}) {
  return (
    <article className="group card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link
        href={`/services/${service.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-brand-100"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={service.imageUrl}
          alt=""
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={priority}
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-brand-800 shadow-sm">
          {service.category === "emergency" ? "24/7 Emergency" : "Standard"}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold leading-snug text-ink">
          <Link
            href={`/services/${service.slug}`}
            className="transition hover:text-brand-700"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-ink-muted">
          {service.shortSummary}
        </p>
        <Link
          href={`/services/${service.slug}`}
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-700"
        >
          Read more
          <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
