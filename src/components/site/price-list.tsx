import { PRICE_ITEMS } from "@/config/pricing";

export function PriceList() {
  return (
    <div className="overflow-hidden rounded-3xl border border-brand-900/10 bg-white shadow-card">
      <div className="border-b border-brand-900/10 bg-brand-50/60 p-6 sm:p-7">
        <span className="chip bg-white">Clear, upfront pricing</span>
        <h2 className="mt-3 text-2xl font-extrabold text-ink">
          Electrician prices
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-muted">
          Current rates for emergency call-outs, pre-booked work and common
          materials. We confirm the total with you before any work starts, so
          there are no surprises when the job is finished.
        </p>
      </div>

      <dl className="divide-y divide-brand-900/10">
        {PRICE_ITEMS.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-7"
          >
            <dt className="text-sm font-semibold text-ink">
              {item.label}
              {item.note ? (
                <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                  {item.note}
                </span>
              ) : null}
            </dt>
            <dd className="flex shrink-0 items-baseline gap-2 text-sm">
              <span className="text-base font-extrabold text-brand-800">
                {item.price}
              </span>
              {item.was ? (
                <s
                  className="text-xs font-semibold text-ink-muted decoration-ink-muted/70"
                  aria-label={`Was £${item.was}`}
                >
                  was {item.was}
                </s>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>

      <div className="border-t border-brand-900/10 bg-white px-6 py-4 sm:px-7">
        <p className="text-xs leading-5 text-ink-muted">
          Prices are as advertised by Instant Services 247. Materials are charged
          per item where stated. Parking, congestion charges or major remedial
          work may be quoted separately after inspection. Call{" "}
          <a href="tel:+447537858862" className="font-bold text-brand-700 underline">
            +44 7537 858862
          </a>{" "}
          to confirm the rate for your job.
        </p>
      </div>
    </div>
  );
}
