import Image from 'next/image';

export function StoreSection() {
  return (
    <section className="relative h-[100svh] min-h-[520px] w-full overflow-hidden bg-[#2A1711]" aria-label="Caratspun boutique">
      <Image
        src="/images/store-interior.jpg"
        alt="Warmly lit Caratspun jewellery boutique with elegant display cases"
        fill
        priority={false}
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/15" aria-hidden="true" />
    </section>
  );
}
