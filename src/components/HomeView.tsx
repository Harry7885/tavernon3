import { ArrowRight, MapPin, Music } from 'lucide-react';
import { PageRoute, TAVERN_IMAGES, TAVERN_INFO } from '../data/tavernData';
import { ResilientImage } from './ResilientImage';

interface HomeViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: (note?: string) => void;
}

export function HomeView({ onNavigate, onOpenReserve }: HomeViewProps) {
  return (
    <div>
      {/* Copper top announcement bar */}
      <p className="bg-[var(--accent)] px-4 py-2.5 text-center font-display text-sm uppercase tracking-[0.18em] text-[var(--accent-foreground)]">
        Live music every Friday &amp; Saturday night
      </p>

      {/* Hero */}
      <section className="overflow-x-clip">
        <div className="mx-auto flex min-h-[74svh] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
          <img
            src={TAVERN_IMAGES.logo}
            alt="Tavern on 3 Bar & Grill"
            width={427}
            height={381}
            className="h-36 w-auto sm:h-48"
          />

          <p className="tavern-eyebrow mt-8">{TAVERN_INFO.cityState}</p>

          <h1 className="mt-4 font-display text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-[0.08em] text-[#f4efe4] text-balance">
            Rocky Hill&apos;s Neighborhood{' '}
            <span className="text-[var(--primary)]">Bar &amp; Grill</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-[var(--muted-foreground)] text-balance sm:text-base">
            Good food, great drinks, better nights in Rocky Hill, CT. Tavern on
            3 is your neighborhood restaurant, serving sirloin burgers, wings,
            weekend brunch, happy hour, craft cocktails, live music, and karaoke.
          </p>

          <div className="mt-6 grid w-full max-w-md gap-3 sm:grid-cols-2">
            <a
              href={TAVERN_INFO.orderOnlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--background)]/60 hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] px-8 h-13 font-display text-base font-medium uppercase tracking-widest transition-colors"
            >
              Order online
            </a>

            <button
              type="button"
              onClick={() => onOpenReserve('')}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 px-8 h-13 font-display text-base font-medium uppercase tracking-widest shadow-glow transition-opacity cursor-pointer"
            >
              Reserve a table
            </button>
          </div>
        </div>
      </section>

      {/* Hours Strip */}
      <section aria-label="Hours" className="border-y border-[var(--border)] tavern-glass">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
          {TAVERN_INFO.storeHours.map((entry) => (
            <div key={entry.label} className="px-4 py-5 text-center sm:px-5">
              <dt className="tavern-eyebrow">{entry.label}</dt>
              <dd className="mt-2 font-display text-base sm:text-lg tabular-nums">
                {entry.time}
              </dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-[var(--border)]/60 px-4 py-3 text-center text-xs sm:text-sm text-[var(--muted-foreground)] flex flex-wrap justify-center gap-x-8 gap-y-1">
          <span>
            <strong className="font-display uppercase tracking-widest text-[var(--primary)] font-medium">
              Brunch · Sat &amp; Sun:
            </strong>{' '}
            <span className="tabular-nums">11:00 AM – 2:00 PM</span>
          </span>
          <span>
            <strong className="font-display uppercase tracking-widest text-[var(--primary)] font-medium">
              Happy Hour · Mon – Fri:
            </strong>{' '}
            <span className="tabular-nums">2:00 PM – 6:00 PM</span>
          </span>
        </div>
      </section>

      {/* What's on at the Tavern */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="tavern-eyebrow text-center">Pull up a stool</p>
        <h2 className="mt-4 text-center font-display text-4xl font-semibold sm:text-5xl text-balance">
          What&apos;s on at the Tavern
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="group text-left flex flex-col rounded-lg border border-[var(--border)] tavern-glass p-7 transition-colors hover:border-[var(--primary)] cursor-pointer"
          >
            <h3 className="text-2xl font-medium">The menu</h3>
            <p className="mt-3 flex-1 text-[var(--muted-foreground)]">
              Hand rolled sirloin burgers, wings eleven ways, loaded skillets
              and tavern classics.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-[var(--primary)]">
              See more
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('happy-hour')}
            className="group text-left flex flex-col rounded-lg border border-[var(--border)] tavern-glass p-7 transition-colors hover:border-[var(--primary)] cursor-pointer"
          >
            <h3 className="text-2xl font-medium">Happy hour</h3>
            <p className="mt-3 flex-1 text-[var(--muted-foreground)]">
              Monday to Friday, 2 to 6pm. $7 appetizers, $5 well drinks and $4
              domestic bottles.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-[var(--primary)]">
              See more
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('brunch')}
            className="group text-left flex flex-col rounded-lg border border-[var(--border)] tavern-glass p-7 transition-colors hover:border-[var(--primary)] cursor-pointer"
          >
            <h3 className="text-2xl font-medium">Weekend brunch</h3>
            <p className="mt-3 flex-1 text-[var(--muted-foreground)]">
              Saturday and Sunday, 11am to 2pm. Short rib skillets, pancake
              tacos and loaded Marys.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 font-display text-sm uppercase tracking-widest text-[var(--primary)]">
              See more
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </button>
        </div>
      </section>

      {/* Feature Split 1: Old Fashioned & Live Music */}
      <section className="border-y border-[var(--border)] tavern-glass">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:py-24">
          <ResilientImage
            src={TAVERN_IMAGES.oldFashioned}
            alt="An old fashioned with an orange twist on a dark wooden bar"
            fallbackLabel="Tavern Old Fashioned"
            className="aspect-[4/5] w-full rounded-lg object-cover md:aspect-[3/4]"
          />

          <div>
            <Music className="size-8 text-[var(--primary)]" aria-hidden="true" />
            <p className="tavern-eyebrow mt-5">
              Friday Music Nights &amp; Saturday Karaoke
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
              Live music &amp; karaoke
            </h2>
            <p className="mt-5 text-lg text-[var(--muted-foreground)]">
              Live acoustic music every Friday evening (6 to 9pm) and DJ
              Karaoke with Kelsey every Saturday night. Grab a signature
              cocktail, order something for the table and stay a while.
            </p>
            <p className="mt-4 text-[var(--muted-foreground)]">
              Follow us for the weekly line-up on{' '}
              <a
                href={TAVERN_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] underline underline-offset-4"
              >
                Facebook
              </a>{' '}
              and{' '}
              <a
                href={TAVERN_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--primary)] underline underline-offset-4"
              >
                Instagram
              </a>
              .
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('entertainment')}
                className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 px-5 h-9 font-display text-sm font-medium uppercase tracking-widest transition-opacity cursor-pointer"
              >
                Monthly flyer &amp; lineup
              </button>
              <button
                type="button"
                onClick={() => onNavigate('drinks')}
                className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)] px-4 h-9 font-display text-sm font-medium uppercase tracking-widest hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors cursor-pointer"
              >
                See the drinks list
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Monthly Entertainment Flyer Section */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:pt-24">
        <div className="rounded-lg border border-[var(--border)] tavern-glass p-6 sm:p-10 grid gap-8 items-center md:grid-cols-12">
          <div className="md:col-span-5 overflow-hidden rounded-lg border border-[var(--border)] bg-white">
            <button
              type="button"
              onClick={() => onNavigate('entertainment')}
              className="block w-full cursor-pointer"
              aria-label="Open Entertainment page and full monthly flyer"
            >
              <ResilientImage
                src={TAVERN_IMAGES.entertainmentFlyer}
                alt="Tavern on 3 January live music flyer featuring Friday Music Nights and Saturday DJ Karaoke with Kelsey"
                fallbackLabel="Monthly Entertainment Flyer"
                className="w-full h-auto object-contain"
              />
            </button>
          </div>

          <div className="md:col-span-7">
            <p className="tavern-eyebrow">Issued Every Month</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
              Monthly Entertainment Flyer
            </h2>
            <p className="mt-3 text-base text-[var(--muted-foreground)] leading-relaxed">
              Check this month&apos;s Friday acoustic acts (Alex Cohen Dec 4,
              Luke Domozick Dec 11, Rahsaan Langley Dec 18 · Closed Dec 25) and
              Every Saturday DJ Karaoke with Kelsey.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('entertainment')}
                className="inline-flex items-center gap-2 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 px-5 h-10 font-display text-sm font-medium uppercase tracking-widest transition-opacity cursor-pointer"
              >
                <span>View Entertainment Schedule</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Holidays Gift Card Promotion Flyer Section */}
      <section className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="rounded-lg border border-[var(--primary)]/40 tavern-glass p-6 sm:p-10 grid gap-8 items-center md:grid-cols-12">
          <div className="md:col-span-5 md:order-2 overflow-hidden rounded-lg border border-[var(--border)] bg-white">
            <button
              type="button"
              onClick={() => onNavigate('promotion')}
              className="block w-full cursor-pointer"
              aria-label="Open Promotion page and view Holidays Gift Card Special flyer"
            >
              <ResilientImage
                src={TAVERN_IMAGES.promotionFlyer}
                alt="Tavern on 3 Holidays Gift Card Special flyer: Buy $50 get extra $10, Buy $100 get extra $25"
                fallbackLabel="Holidays Gift Card Special"
                className="w-full h-auto object-contain"
              />
            </button>
          </div>

          <div className="md:col-span-7 md:order-1">
            <p className="tavern-eyebrow">Holiday Promotion · Till Dec 31, 2026</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
              Holidays Gift Card Special
            </h2>
            <p className="mt-3 text-base text-[var(--muted-foreground)] leading-relaxed">
              Buy $50 and get an extra $10, or buy $100 and get an extra $25.
              Available only at Tavern on 3—cannot be combined with other offers,
              coupons, or vouchers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={TAVERN_INFO.giftCardHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 px-5 h-10 font-display text-sm font-medium uppercase tracking-widest transition-opacity"
              >
                Buy Gift Card
              </a>
              <button
                type="button"
                onClick={() => onNavigate('promotion')}
                className="inline-flex items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--background)] px-5 h-10 font-display text-sm font-medium uppercase tracking-widest hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors cursor-pointer"
              >
                <span>See Promotion Details</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Split 2: Brunch Mimosas & Catering */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 lg:py-24">
        <div className="md:order-2">
          <ResilientImage
            src={TAVERN_IMAGES.brunchMimosas}
            alt="Two mimosas with orange slices"
            fallbackLabel="Brunch Mimosas"
            className="aspect-[4/3] w-full rounded-lg object-cover"
          />
        </div>

        <div>
          <p className="tavern-eyebrow">Take out &amp; catering</p>
          <h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
            Feeding a crowd?
          </h2>
          <p className="mt-5 text-lg text-[var(--muted-foreground)]">
            Take out and catering are available, and we host in-house parties
            too. Order online for pick-up, or email us to plan your event.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={TAVERN_INFO.orderOnlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 h-9 px-4 font-display text-sm font-medium uppercase tracking-widest transition-opacity"
            >
              Order take out
            </a>
            <button
              type="button"
              onClick={() => onNavigate('visit')}
              className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] h-9 px-4 font-display text-sm font-medium uppercase tracking-widest transition-colors cursor-pointer"
            >
              Email about catering
            </button>
          </div>
        </div>
      </section>

      {/* Location CTA */}
      <section className="border-t border-[var(--border)] tavern-glass">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
          <MapPin
            className="mx-auto size-8 text-[var(--primary)]"
            aria-hidden="true"
          />
          <h2 className="mt-5 font-display text-4xl font-semibold sm:text-5xl">
            {TAVERN_INFO.street}
          </h2>
          <p className="mt-2 text-lg text-[var(--muted-foreground)]">
            {TAVERN_INFO.cityState}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={TAVERN_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 h-9 px-4 font-display text-sm font-medium uppercase tracking-widest transition-opacity"
            >
              Get directions
            </a>
            <a
              href={TAVERN_INFO.phoneHref}
              className="inline-flex items-center justify-center rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] h-9 px-4 font-display text-sm font-medium uppercase tracking-widest tabular-nums transition-colors"
            >
              {TAVERN_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
