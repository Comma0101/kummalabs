import Link from "next/link";

export default function StudioNotFound() {
  return (
    <section className="studio-wrap py-20 sm:py-28">
      <p className="studio-kicker">404</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">Page not found</h1>
      <p className="mt-5 max-w-prose text-lg text-graphite">Browse the studio’s Hyprland themes, or get help finding a receipt and download from an existing order.</p>
      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
        <Link href="/" className="studio-button">Back to the index <span aria-hidden="true">→</span></Link>
        <Link href="/orders" className="studio-action">Order help <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
