import { TAVERN_INFO } from '../data/tavernData';

interface RockyHillFoodViewProps {
  onNavigate: (page: 'menu' | 'visit') => void;
  onOpenReserve: (note?: string) => void;
}

export function RockyHillFoodView({
  onNavigate,
  onOpenReserve,
}: RockyHillFoodViewProps) {
  return (
    <div className="pb-20">
      <div className="mx-auto max-w-4xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">950 Cromwell Avenue · Rocky Hill, CT</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Rocky Hill Food
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base leading-relaxed text-[#c2b6a3] sm:text-lg">
          Looking for great Rocky Hill food? Tavern on 3 serves modern American
          favorites, handcrafted burgers, shareable starters, salads, entrées,
          cocktails, and local beer in a welcoming bar and grill atmosphere.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="rounded-md border border-[rgba(244,239,228,0.25)] px-5 py-2.5 font-display text-sm uppercase tracking-[0.14em] text-[#f4efe4] transition-colors hover:border-[#d9a854]"
          >
            View the menu
          </button>
          <button
            type="button"
            onClick={() => onOpenReserve()}
            className="rounded-md bg-[var(--primary)] px-5 py-2.5 font-display text-sm uppercase tracking-[0.14em] text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
          >
            Reserve a table
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7 sm:p-9">
          <h2 className="font-display text-3xl font-semibold text-[#f4efe4]">
            Modern American Food in Rocky Hill
          </h2>
          <p className="mt-4 leading-relaxed text-[#c2b6a3]">
            From juicy burgers and crispy wings to hearty entrées and fresh
            salads, Tavern on 3 is an easy choice for lunch, dinner, or a
            relaxed night out on Cromwell Avenue. Guests can dine in, stop by
            for happy hour, or order food online for takeout.
          </p>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Burgers & Sandwiches',
              text: 'Handcrafted burgers, loaded sliders, and hearty melts served with satisfying sides.',
            },
            {
              title: 'Shareable Favorites',
              text: 'Wings, appetizers, loaded skillets, and snacks made for friends and the table.',
            },
            {
              title: 'Drinks & Entertainment',
              text: 'Cocktails, beer, Friday live music, Saturday karaoke, and weekend brunch.',
            },
          ].map((item) => (
            <article
              key={item.title}
              className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-6"
            >
              <h3 className="font-display text-2xl text-[#f4efe4]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c2b6a3]">
                {item.text}
              </p>
            </article>
          ))}
        </section>

        <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7 sm:p-9">
          <h2 className="font-display text-3xl font-semibold text-[#f4efe4]">
            Visit Tavern on 3
          </h2>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            <div>
              <p className="font-medium text-[#f4efe4]">Address</p>
              <a
                href={TAVERN_INFO.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 block text-[#c2b6a3] underline decoration-[rgba(217,168,84,0.45)] underline-offset-4 hover:text-[#d9a854]"
              >
                {TAVERN_INFO.street}
                <br />
                {TAVERN_INFO.cityStateZip}
              </a>
            </div>
            <div>
              <p className="font-medium text-[#f4efe4]">Reservations & phone</p>
              <a
                href={TAVERN_INFO.phoneHref}
                className="mt-1 block text-[#c2b6a3] tabular-nums hover:text-[#d9a854]"
              >
                {TAVERN_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => onNavigate('visit')}
                className="mt-3 text-sm text-[#d9a854] underline underline-offset-4"
              >
                View hours and directions
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
