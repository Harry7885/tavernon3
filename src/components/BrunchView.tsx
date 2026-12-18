import {
  BRUNCH_COCKTAILS,
  BRUNCH_DISHES,
  TAVERN_IMAGES,
} from '../data/tavernData';
import { ResilientImage } from './ResilientImage';

interface BrunchViewProps {
  onOpenReserve: (note?: string) => void;
}

export function BrunchView({ onOpenReserve }: BrunchViewProps) {
  return (
    <div className="pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Saturday &amp; Sunday · 11am to 2pm</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Weekend Brunch
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          In house only. Short rib skillets, pancake tacos, loaded Marys, and
          fresh mimosas.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Brunch Feature Spotlight */}
        <div className="grid gap-8 items-stretch md:grid-cols-12 rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass overflow-hidden mb-14">
          <div className="md:col-span-6 relative min-h-[260px]">
            <ResilientImage
              src={TAVERN_IMAGES.brunchSkillet}
              alt="Short Rib Breakfast Skillet with crispy tots, sunny side eggs, and brunch mimosa"
              fallbackLabel="Weekend Brunch Spotlight"
              className="w-full h-full object-cover md:absolute md:inset-0"
            />
          </div>
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
            <p className="tavern-eyebrow">Brunch Favorite</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#f4efe4]">
              Short Rib Skillet &amp; Ultimate Marys
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#c2b6a3] leading-relaxed">
              Slow-braised bourbon short rib layered over home fries, melted
              cheddar, and sautéed onions with two sunny-side eggs—paired with
              our Loaded Mimosa or Ultimate Mary topped with a burger slider and
              cajun wing.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenReserve('Weekend Brunch table (Sat/Sun 11am-2pm)')}
                className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
              >
                Reserve a Brunch Table
              </button>
            </div>
          </div>
        </div>

        {/* Brunch Cocktails */}
        <section>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#d9a854]">
            Brunch Cocktails
          </h2>
          <div className="gold-rule mt-4 mb-8 w-full" />

          <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            {BRUNCH_COCKTAILS.map((item) => (
              <li
                key={item.name}
                className="border-b border-[rgba(244,239,228,0.1)] pb-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-medium text-[#f4efe4]">
                    {item.name}
                  </h3>
                  <span className="font-display text-lg font-medium text-[#d9a854] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-1.5 text-sm sm:text-base text-[#c2b6a3]">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        {/* Brunch Menu */}
        <section className="pt-14">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#d9a854]">
            Brunch Menu
          </h2>
          <div className="gold-rule mt-4 mb-8 w-full" />

          <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
            {BRUNCH_DISHES.map((item) => (
              <li
                key={item.name}
                className="border-b border-[rgba(244,239,228,0.1)] pb-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg sm:text-xl font-medium text-[#f4efe4]">
                    {item.name}
                  </h3>
                  <span className="font-display text-lg font-medium text-[#d9a854] tabular-nums shrink-0">
                    {item.price}
                  </span>
                </div>
                {item.description && (
                  <p className="mt-1.5 text-sm sm:text-base text-[#c2b6a3] leading-relaxed">
                    {item.description}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => onOpenReserve('Weekend Brunch table (Sat/Sun 11am-2pm)')}
            className="px-7 py-3.5 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
          >
            Reserve a Brunch Table
          </button>
        </div>
      </div>
    </div>
  );
}
