import {
  BoltIcon,
  ClockIcon,
  ShieldIcon,
  WrenchIcon,
} from "@/components/ui/icons";

const ITEMS = [
  {
    icon: ClockIcon,
    title: "24/7, 365 days",
    text: "Real people answer the phone day and night, including bank holidays.",
  },
  {
    icon: BoltIcon,
    title: "One-hour response",
    text: "We send the nearest qualified electrician, with over 95% arriving within the hour.",
  },
  {
    icon: WrenchIcon,
    title: "Qualified & insured",
    text: "Experienced engineers who diagnose faults properly and work cleanly.",
  },
  {
    icon: ShieldIcon,
    title: "Safety first",
    text: "Testing and certification where required, with clear advice before work starts.",
  },
];

export function TrustBar() {
  return (
    <section className="border-y border-brand-900/10 bg-white">
      <div className="container-shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-ink">{item.title}</h2>
                <p className="mt-1 text-xs leading-5 text-ink-muted">{item.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
