import { useState } from 'react';
import { Calendar, Maximize2, Mic2, Music, X } from 'lucide-react';
import {
  ENTERTAINMENT_SCHEDULE,
  TAVERN_IMAGES,
  TAVERN_INFO,
} from '../data/tavernData';
import { ResilientImage } from './ResilientImage';

interface EntertainmentViewProps {
  onOpenReserve: (note?: string) => void;
  onOpenApply: (tab: 'job' | 'entertainment') => void;
}

export function EntertainmentView({
  onOpenReserve,
  onOpenApply,
}: EntertainmentViewProps) {
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);

  return (
    <div className="pb-20">
      {/* Page Header */}
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Friday Live Music &amp; Saturday Karaoke</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Entertainment
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          Live local musicians every Friday evening and DJ Karaoke with Kelsey
          every Saturday night.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        {/* Monthly Entertainment Flyer Section */}
        <section className="rounded-lg border border-[var(--border)] tavern-glass p-6 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-12 items-start">
            {/* Left: Official Monthly Flyer Image */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[var(--border)] bg-white shadow-lg">
                <button
                  type="button"
                  onClick={() => setFlyerModalOpen(true)}
                  className="group relative block w-full text-left cursor-pointer"
                  aria-label="View monthly entertainment flyer full size"
                >
                  <ResilientImage
                    src={TAVERN_IMAGES.entertainmentFlyer}
                    alt="Tavern on 3 January live music flyer featuring The Acoustic Thunder, Brett Potter, Usual Suspects, On The Fly - FCM Acoustic, and Saturday DJ Karaoke with Kelsey"
                    fallbackLabel="Monthly Entertainment Flyer"
                    className="w-full h-auto object-contain"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-[#181411]/88 px-3 py-1.5 font-display text-xs uppercase tracking-widest text-[#f4efe4] border border-[var(--border)] group-hover:border-[var(--primary)] group-hover:text-[var(--primary)] transition-colors">
                    <Maximize2 className="size-3.5" aria-hidden="true" />
                    View Full Flyer
                  </span>
                </button>
              </div>
              <p className="mt-3 text-center text-xs text-[var(--muted-foreground)]">
                New entertainment flyer issued every month · Click flyer to enlarge
              </p>
            </div>

            {/* Right: Monthly Lineup Breakdown */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="tavern-eyebrow">Monthly Entertainment Flyer</p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#f4efe4]">
                  {ENTERTAINMENT_SCHEDULE.monthLabel} Lineup
                </h2>
                <p className="mt-3 text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                  {ENTERTAINMENT_SCHEDULE.description}
                </p>

                <div className="gold-rule mt-5 mb-7 w-full" />

                {/* Friday Music Nights */}
                <h3 className="flex items-center gap-2 font-display text-xl uppercase tracking-wider text-[var(--primary)]">
                  <Music className="size-5" aria-hidden="true" />
                  <span>Friday Music Nights</span>
                </h3>

                <ul className="mt-4 divide-y divide-[var(--border)]/70 border-y border-[var(--border)]/70">
                  {ENTERTAINMENT_SCHEDULE.fridays.map((event) => (
                    <li
                      key={event.date}
                      className="py-4 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-display text-sm uppercase tracking-wider text-[var(--primary)] w-16 shrink-0 tabular-nums">
                          {event.date}
                        </span>
                        <div>
                          <p className="text-lg font-medium text-[#f4efe4]">
                            {event.act}
                          </p>
                          {event.note && (
                            <p className="text-xs text-[var(--muted-foreground)]">
                              {event.note}
                            </p>
                          )}
                        </div>
                      </div>
                      <span className="font-display text-sm tracking-wider text-[#c2b6a3] tabular-nums">
                        {event.time}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Saturday DJ Karaoke */}
                <div className="mt-7 rounded-lg border border-[var(--primary)]/45 bg-[var(--background)]/70 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <Mic2
                      className="size-6 text-[var(--primary)] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="tavern-eyebrow">Every Saturday</p>
                      <h3 className="mt-1 font-display text-2xl font-medium text-[#f4efe4]">
                        {ENTERTAINMENT_SCHEDULE.saturday.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                        {ENTERTAINMENT_SCHEDULE.saturday.detail}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-base uppercase tracking-wider text-[var(--primary)] tabular-nums shrink-0">
                    {ENTERTAINMENT_SCHEDULE.saturday.time}
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenReserve('Live music or Saturday Karaoke table')
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 font-display text-sm uppercase tracking-widest bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-medium rounded-md transition-opacity cursor-pointer"
                >
                  <Calendar className="size-4" aria-hidden="true" />
                  Reserve a Table
                </button>
                <button
                  type="button"
                  onClick={() => onOpenApply('entertainment')}
                  className="px-6 py-3 font-display text-sm uppercase tracking-widest border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] text-[#f4efe4] rounded-md transition-colors cursor-pointer"
                >
                  Entertainment Signup Form
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Social Follow Band */}
        <section className="rounded-lg border border-[var(--border)] tavern-glass p-7 sm:p-9 text-center">
          <p className="tavern-eyebrow">Stay in the loop</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#f4efe4]">
            Catch Next Month&apos;s Lineup First
          </h2>
          <p className="mt-3 mx-auto max-w-xl text-sm sm:text-base text-[var(--muted-foreground)]">
            We issue a new entertainment flyer every month with Friday acoustic
            artists and weekend specials. Follow us on{' '}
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
        </section>
      </div>

      {/* Full-size Flyer Lightbox Modal */}
      {flyerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Monthly Entertainment Flyer Full View"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          onClick={() => setFlyerModalOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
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
                src={TAVERN_IMAGES.entertainmentFlyer}
                alt="Tavern on 3 Monthly Entertainment Flyer"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
