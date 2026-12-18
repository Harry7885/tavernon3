import { useState } from 'react';
import { ExternalLink, Gift, Maximize2, Phone, X } from 'lucide-react';
import {
  PROMOTION_OFFERS,
  TAVERN_IMAGES,
  TAVERN_INFO,
} from '../data/tavernData';
import { ResilientImage } from './ResilientImage';

export function PromotionView() {
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<'50' | '100'>('100');

  const activeTier =
    PROMOTION_OFFERS.tiers.find((t) => t.id === selectedTier) ??
    PROMOTION_OFFERS.tiers[1];

  return (
    <div className="pb-20">
      {/* Page Header */}
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Seasonal Offers</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Promotion
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          {PROMOTION_OFFERS.headline} · {PROMOTION_OFFERS.validity}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        {/* Flyer & Offer Details */}
        <section className="rounded-lg border border-[var(--border)] tavern-glass p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            {/* Left: Attached Promotion Flyer */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-lg">
                <button
                  type="button"
                  onClick={() => setFlyerModalOpen(true)}
                  className="group relative block w-full text-left cursor-pointer"
                  aria-label="View Holidays Gift Card Special flyer full size"
                >
                  <ResilientImage
                    src={TAVERN_IMAGES.promotionFlyer}
                    alt="Tavern on 3 Holidays Gift Card Special flyer: Buy $50 get extra $10, Buy $100 get extra $25, offer till Dec 31, 2026"
                    fallbackLabel="Holidays Gift Card Special"
                    className="w-full h-auto object-contain"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#181411]/88 px-3 py-1.5 font-display text-xs uppercase tracking-widest text-[#f4efe4] border border-[var(--border)] group-hover:border-[var(--primary)] group-hover:text-[var(--primary)] transition-colors">
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                    View Full Flyer
                  </span>
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-[var(--muted-foreground)]">
                Click flyer to enlarge · {PROMOTION_OFFERS.availability}
              </p>
            </div>

            {/* Right: Tier Summary */}
            <div className="lg:col-span-7">
              <p className="tavern-eyebrow">{PROMOTION_OFFERS.availability}</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
                {PROMOTION_OFFERS.headline}
              </h2>
              <p className="mt-3 text-base text-[var(--muted-foreground)] leading-relaxed">
                {PROMOTION_OFFERS.subline}
              </p>

              <div className="gold-rule mt-5 mb-7 w-full" />

              <div className="grid gap-4 sm:grid-cols-2">
                {PROMOTION_OFFERS.tiers.map((tier) => {
                  const isSelected = selectedTier === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTier(tier.id)}
                      className={`text-left rounded-lg border p-6 transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[var(--primary)] bg-[var(--primary)]/12'
                          : 'border-[var(--border)] bg-[var(--background)]/55 hover:border-[var(--primary)]/60'
                      }`}
                    >
                      <p className="tavern-eyebrow">{tier.label}</p>
                      <p className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4] tabular-nums">
                        {tier.buyAmount}{' '}
                        <span className="text-[var(--primary)]">
                          + {tier.bonusAmount}
                        </span>
                      </p>
                      <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                        {tier.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 space-y-1.5 text-sm text-[var(--muted-foreground)]">
                <p className="text-[#f4efe4] font-medium">
                  {PROMOTION_OFFERS.validity}
                </p>
                <p className="text-xs">{PROMOTION_OFFERS.terms}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Gift Card Buying Option */}
        <section className="rounded-lg border border-[var(--primary)]/50 tavern-glass p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-[var(--primary)]">
                <Gift className="size-6" aria-hidden="true" />
                <span className="tavern-eyebrow">Purchase Gift Cards</span>
              </div>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
                Buy a Tavern on 3 Gift Card
              </h2>
              <p className="mt-3 text-base text-[var(--muted-foreground)] leading-relaxed">
                Selected tier:{' '}
                <strong className="text-[#f4efe4]">
                  Buy {activeTier.buyAmount} and get an extra{' '}
                  {activeTier.bonusAmount}
                </strong>{' '}
                (total value{' '}
                <strong className="text-[var(--primary)] tabular-nums">
                  {activeTier.totalValue}
                </strong>
                ). Order online anytime or pick up physical gift cards at{' '}
                {TAVERN_INFO.street}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={TAVERN_INFO.giftCardHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-display text-sm sm:text-base font-medium uppercase tracking-widest bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 rounded-md shadow-glow transition-opacity whitespace-nowrap"
              >
                <span>Buy Gift Card Online</span>
                <ExternalLink className="size-4" aria-hidden="true" />
              </a>

              <a
                href={TAVERN_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 font-display text-sm uppercase tracking-widest border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] text-[#f4efe4] rounded-md transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="size-4 text-[var(--primary)]" aria-hidden="true" />
                <span>{TAVERN_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Full-Size Flyer Modal */}
      {flyerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Holidays Gift Card Special Flyer Full View"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          onClick={() => setFlyerModalOpen(false)}
        >
          <div
            className="relative max-w-xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFlyerModalOpen(false)}
              aria-label="Close flyer preview"
              className="self-end mb-2 inline-flex items-center gap-1.5 rounded-md bg-[#201a16] border border-[var(--border)] px-3 py-1.5 font-display text-xs uppercase tracking-widest text-[#f4efe4] hover:border-[var(--primary)] cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
              Close
            </button>
            <div className="overflow-auto rounded-lg border border-[var(--border)] bg-white max-h-[82vh]">
              <img
                src={TAVERN_IMAGES.promotionFlyer}
                alt="Tavern on 3 Holidays Gift Card Special Flyer"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
