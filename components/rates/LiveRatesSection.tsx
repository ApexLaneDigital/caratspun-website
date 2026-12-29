import { GoldRate } from './GoldRate';
import { SilverRate } from './SilverRate';
import { DiamondRate } from './DiamondRate';

export function LiveRatesSection() {
  return (
    <section className="border-y border-[#b8975a]/25 bg-[#f8f5ee]" aria-label="Live precious metal and diamond rates">
      <div className="gc-container grid grid-cols-1 divide-y divide-[#b8975a]/25 px-0 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        <GoldRate />
        <SilverRate />
        <DiamondRate />
      </div>
    </section>
  );
}
