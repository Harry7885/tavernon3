import {
  HAPPY_HOUR_DRINKS,
  HAPPY_HOUR_FOOD,
  PageRoute,
} from '../data/tavernData';

interface HappyHourViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: (note?: string) => void;
}

export function HappyHourView({
  onNavigate,
  onOpenReserve,
}: HappyHourViewProps) {
  return (
    <div className="pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Monday – Friday · 2 to 6pm</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Happy Hour
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          In house only. No to-go happy hour.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
        {/* $7 Appetizers */}
        <section>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl sm:text-5xl font-semibold text-[#d9a854] tabular-nums">
              $7
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
              Appetizers
            </h2>
          </div>
          <div className="gold-rule mt-4 mb-8 w-full" />

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HAPPY_HOUR_FOOD.map((item) => (
              <li
                key={item.name}
                className="tavern-glass rounded-lg border border-[rgba(244,239,228,0.12)] p-5"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-medium text-[#f4efe4]">
                    {item.name}
                  </h3>
                  <span className="font-display text-lg font-medium text-[#d9a854] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-1.5 text-sm text-[#c2b6a3]">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* $4+ Drinks */}
        <section>
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl sm:text-5xl font-semibold text-[#d9a854] tabular-nums">
              $4+
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
              Drinks
            </h2>
          </div>
          <div className="gold-rule mt-4 mb-8 w-full" />

          <ul className="grid gap-5 md:grid-cols-2">
            {HAPPY_HOUR_DRINKS.map((drink) => (
              <li
                key={drink.name}
                className="tavern-glass rounded-lg border border-[rgba(244,239,228,0.14)] p-6 flex items-start gap-5"
              >
                <span className="font-display text-3xl font-semibold text-[#d9a854] tabular-nums shrink-0">
                  {drink.price}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-medium text-[#f4efe4]">
                    {drink.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#c2b6a3] leading-relaxed">
                    {drink.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Actions */}
        <div className="pt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenReserve('Happy Hour table (Mon-Fri 2-6pm)')}
            className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
          >
            Reserve a Table
          </button>
          <button
            type="button"
            onClick={() => onNavigate('drinks')}
            className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] border border-[rgba(244,239,228,0.25)] hover:border-[#d9a854] text-[#f4efe4] rounded-md transition-colors cursor-pointer"
          >
            Full Drinks List
          </button>
        </div>
      </div>
    </div>
  );
}
