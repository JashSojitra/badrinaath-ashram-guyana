"use client";

/** Usually a dropped connection. Offers one clear way forward instead of a blank screen. */
export default function AdminError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto max-w-md px-5 py-24 text-center">
      <h1 className="font-display text-3xl">This page didn&apos;t load</h1>
      <p className="mt-3 text-ink/70">The connection may have dropped. Nothing on the website has changed.</p>
      <button type="button" onClick={reset} className="btn btn-gold mt-6">Try again</button>
      <p className="mt-5"><a href="/admin" className="font-semibold text-terra-deep underline underline-offset-4">Back to the dashboard</a></p>
    </div>
  );
}
