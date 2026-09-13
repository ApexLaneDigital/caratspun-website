import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ backgroundColor: 'var(--gc-background)' }}
    >
      <p
        className="text-[6rem] font-light leading-none mb-4"
        style={{ fontFamily: 'var(--font-display)', color: 'var(--gc-gold)', opacity: 0.3 }}
      >
        404
      </p>
      <h1
        className="text-3xl font-light text-[var(--gc-text)] mb-4"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Page Not Found
      </h1>
      <p className="text-sm text-[var(--gc-text-muted)] mb-10 max-w-[360px]">
        The page you are looking for may have been moved, renamed, or does not exist.
      </p>
      <div className="flex gap-4">
        <Link href="/" className="btn-primary">
          Return Home
        </Link>
        <Link href="/shop" className="btn-secondary">
          Browse Jewellery
        </Link>
      </div>
    </div>
  );
}
