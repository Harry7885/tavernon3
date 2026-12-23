import { PageRoute, TAVERN_IMAGES, TAVERN_INFO } from '../data/tavernData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenApply: () => void;
}

export function Footer({ onNavigate, onOpenApply }: FooterProps) {
  const exploreLinks: { id: PageRoute; label: string }[] = [
    { id: 'rocky-hill-food', label: 'Rocky Hill Food' },
    { id: 'menu', label: 'Menu' },
    { id: 'drinks', label: 'Drinks' },
    { id: 'happy-hour', label: 'Happy Hour' },
    { id: 'brunch', label: 'Brunch' },
    { id: 'entertainment', label: 'Entertainment' },
    { id: 'promotion', label: 'Promotion' },
    { id: 'visit', label: 'Visit' },
  ];

  return (
    <footer className="border-t border-[var(--border)] tavern-glass">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[auto_1fr_1fr_1fr]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="self-start cursor-pointer"
          aria-label="Tavern on 3 Home"
        >
          <img
            src={TAVERN_IMAGES.logo}
            alt="Tavern on 3 Bar & Grill"
            width={427}
            height={381}
            loading="lazy"
            className="h-28 w-auto"
          />
        </button>

        <div>
          <h2 className="tavern-eyebrow">Find us</h2>
          <p className="mt-3 text-base">
            <a
              href={TAVERN_INFO.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--primary)] transition-colors"
            >
              {TAVERN_INFO.street}
              <br />
              {TAVERN_INFO.cityState}
            </a>
          </p>
          <p className="mt-3">
            <a
              href={TAVERN_INFO.phoneHref}
              className="hover:text-[var(--primary)] tabular-nums transition-colors"
            >
              {TAVERN_INFO.phoneDisplay}
            </a>
          </p>
          <p>
            <a
              href={TAVERN_INFO.emailHref}
              className="break-all hover:text-[var(--primary)] transition-colors"
            >
              {TAVERN_INFO.email}
            </a>
          </p>
        </div>

        <div>
          <h2 className="tavern-eyebrow">Hours</h2>
          <dl className="mt-3 space-y-2 text-base">
            {TAVERN_INFO.storeHours.map((h) => (
              <div key={h.label}>
                <dt className="text-[var(--muted-foreground)]">{h.label}</dt>
                <dd className="tabular-nums">{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="tavern-eyebrow">Explore</h2>
          <ul className="mt-3 space-y-2">
            {exploreLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className="hover:text-[var(--primary)] transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={onOpenApply}
                className="hover:text-[var(--primary)] transition-colors cursor-pointer"
              >
                Apply
              </button>
            </li>
            <li>
              <a
                href={TAVERN_INFO.giftCardHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Gift cards
              </a>
            </li>
            <li>
              <a
                href={TAVERN_INFO.facebookHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href={TAVERN_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--primary)] transition-colors"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="border-t border-[var(--border)] px-4 py-5 text-center text-sm text-[var(--muted-foreground)]">
        &copy; {TAVERN_INFO.fullName} · {TAVERN_INFO.cityState}
      </p>
    </footer>
  );
}
