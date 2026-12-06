import Link from "next/link";
import { Logo } from "@/components/ui/logo";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-hero px-5 py-16">
      <div className="w-full max-w-lg text-center">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-brand-700">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl font-extrabold">Page not found</h1>
        <p className="mt-3 text-sm leading-6 text-ink-muted">
          The page you are looking for may have moved. Our emergency line is
          still open 24/7 if you need an electrician in London.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">
            Back to homepage
          </Link>
          <Link href="/contact-us" className="btn-outline">
            Contact us
          </Link>
        </div>
      </div>
    </main>
  );
}
