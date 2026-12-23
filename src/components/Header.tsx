import { useId, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute, TAVERN_IMAGES, TAVERN_INFO } from '../data/tavernData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: () => void;
  onOpenApply: () => void;
}

function Facebook3DIcon({ className = 'size-8' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const baseGrad = `fb-base-${uid}`;
  const shineGrad = `fb-shine-${uid}`;
  const rimGrad = `fb-rim-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={baseGrad} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#4DA3FF" />
          <stop offset="48%" stopColor="#1877F2" />
          <stop offset="100%" stopColor="#0B479C" />
        </linearGradient>
        <linearGradient id={shineGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={rimGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#06285A" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* 3D bottom extrusion shadow */}
      <rect x="3" y="5" width="34" height="34" rx="9.5" fill="#072B61" />
      {/* Main glossy Facebook tile */}
      <rect x="3" y="2" width="34" height="34" rx="9.5" fill={`url(#${baseGrad})`} />
      {/* Subtle 3D beveled border */}
      <rect
        x="3.6"
        y="2.6"
        width="32.8"
        height="32.8"
        rx="9"
        fill="none"
        stroke={`url(#${rimGrad})`}
        strokeWidth="1.2"
      />
      {/* Top specular gloss highlight */}
      <path
        d="M12.5 3.2h15c4.6 0 8.3 3.7 8.3 8.3v2.3c-4.5 2.3-10 3.5-15.8 3.5-5.8 0-11.3-1.2-15.8-3.5v-2.3c0-4.6 3.7-8.3 8.3-8.3z"
        fill={`url(#${shineGrad})`}
      />
      {/* Subtle glyph drop shadow */}
      <path
        d="M22.2 35.8V24.1h3.8l.6-4.5h-4.4v-2.9c0-1.3.4-2.2 2.3-2.2h2.4v-4c-.4-.1-1.9-.2-3.5-.2-3.5 0-5.8 2.1-5.8 6v3.3h-3.9v4.5h3.9v11.7h4.6z"
        fill="#062657"
        opacity="0.38"
        transform="translate(0,1.2)"
      />
      {/* Crisp white f mark */}
      <path
        d="M22.2 35.8V24.1h3.8l.6-4.5h-4.4v-2.9c0-1.3.4-2.2 2.3-2.2h2.4v-4c-.4-.1-1.9-.2-3.5-.2-3.5 0-5.8 2.1-5.8 6v3.3h-3.9v4.5h3.9v11.7h4.6z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function Instagram3DIcon({ className = 'size-8' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const warmGrad = `ig-warm-${uid}`;
  const coolGrad = `ig-cool-${uid}`;
  const shineGrad = `ig-shine-${uid}`;

  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={warmGrad} cx="0.28" cy="1.05" r="1.25">
          <stop offset="0%" stopColor="#FFDD55" />
          <stop offset="28%" stopColor="#FF9A3C" />
          <stop offset="56%" stopColor="#EE2A7B" />
          <stop offset="100%" stopColor="#6228D7" />
        </radialGradient>
        <radialGradient id={coolGrad} cx="0.1" cy="0.05" r="0.8">
          <stop offset="0%" stopColor="#4F5BD5" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#962FBF" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#962FBF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={shineGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* 3D bottom extrusion shadow */}
      <rect x="3" y="5" width="34" height="34" rx="9.5" fill="#4A154B" />
      {/* Colorful gradient base */}
      <rect x="3" y="2" width="34" height="34" rx="9.5" fill={`url(#${warmGrad})`} />
      <rect x="3" y="2" width="34" height="34" rx="9.5" fill={`url(#${coolGrad})`} />
      {/* Inner 3D highlight rim */}
      <rect
        x="3.6"
        y="2.6"
        width="32.8"
        height="32.8"
        rx="9"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.34"
        strokeWidth="1.2"
      />
      {/* Top specular gloss highlight */}
      <path
        d="M12.5 3.2h15c4.6 0 8.3 3.7 8.3 8.3v2.3c-4.5 2.3-10 3.5-15.8 3.5-5.8 0-11.3-1.2-15.8-3.5v-2.3c0-4.6 3.7-8.3 8.3-8.3z"
        fill={`url(#${shineGrad})`}
      />
      {/* Camera drop depth */}
      <g transform="translate(0, 1)" opacity="0.28" stroke="#2D0936" fill="none">
        <rect x="10.5" y="9.5" width="19" height="19" rx="5.5" strokeWidth="2.3" />
        <circle cx="20" cy="19" r="4.6" strokeWidth="2.3" />
        <circle cx="25.2" cy="13.8" r="1.4" fill="#2D0936" stroke="none" />
      </g>
      {/* Crisp white Instagram glyph */}
      <rect
        x="10.5"
        y="9.5"
        width="19"
        height="19"
        rx="5.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
      />
      <circle
        cx="20"
        cy="19"
        r="4.6"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.3"
      />
      <circle cx="25.2" cy="13.8" r="1.4" fill="#FFFFFF" />
    </svg>
  );
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'rocky-hill-food', label: 'Rocky Hill Food' },
  { id: 'menu', label: 'Menu' },
  { id: 'drinks', label: 'Drinks' },
  { id: 'happy-hour', label: 'Happy Hour' },
  { id: 'brunch', label: 'Brunch' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'promotion', label: 'Promotion' },
  { id: 'visit', label: 'Visit' },
];

export function Header({
  currentPage,
  onNavigate,
  onOpenReserve,
  onOpenApply,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const handleApplyClick = () => {
    setMobileOpen(false);
    onOpenApply();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        {/* Zone 1: Brand crest logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex min-w-0 items-center gap-3 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)] rounded-sm"
          aria-label="Tavern on 3 Home"
        >
          <img
            src={TAVERN_IMAGES.logo}
            alt="Tavern on 3"
            width={427}
            height={381}
            className="h-11 w-auto shrink-0 lg:h-14"
          />
          <span className="truncate font-display text-lg uppercase tracking-widest text-[var(--foreground)] lg:sr-only">
            Tavern on 3
          </span>
        </button>

        {/* Zone 2: Concise single-line text links */}
        <nav
          aria-label="Main"
          className="hidden items-center justify-center gap-3 xl:gap-5 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`font-display text-xs xl:text-[13px] uppercase tracking-[0.12em] xl:tracking-[0.14em] py-1 border-b transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'text-[var(--primary)] border-[var(--primary)]'
                    : 'text-[var(--muted-foreground)] border-transparent hover:text-[var(--primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleApplyClick}
            className="font-display text-xs xl:text-[13px] uppercase tracking-[0.12em] xl:tracking-[0.14em] py-1 border-b border-transparent text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply
          </button>
        </nav>

        {/* Zone 3: Order online, Reserve a table, Facebook & Instagram thumbs + mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={TAVERN_INFO.orderOnlineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap rounded-md border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] h-9 px-3 py-2 font-display text-xs xl:text-sm font-medium uppercase tracking-widest transition-colors"
          >
            Order online
          </a>

          <button
            type="button"
            onClick={onOpenReserve}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 h-9 px-3 py-2 font-display text-xs xl:text-sm font-medium uppercase tracking-widest transition-opacity cursor-pointer"
          >
            Reserve a table
          </button>

          <a
            href={TAVERN_INFO.facebookHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tavern on 3 on Facebook"
            title="Facebook"
            className="hidden sm:inline-flex shrink-0 items-center justify-center rounded-lg hover:-translate-y-0.5 transition-transform duration-150 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            <Facebook3DIcon className="size-9" />
          </a>

          <a
            href={TAVERN_INFO.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Tavern on 3 on Instagram"
            title="Instagram"
            className="hidden sm:inline-flex shrink-0 items-center justify-center rounded-lg hover:-translate-y-0.5 transition-transform duration-150 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]"
          >
            <Instagram3DIcon className="size-9" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex size-11 shrink-0 items-center justify-center rounded-md border border-[var(--border)] text-[var(--foreground)] lg:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[var(--border)] bg-[var(--background)] px-4 py-3 flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNav('home')}
            className={`text-left px-3 py-2.5 font-display text-sm uppercase tracking-[0.18em] rounded-md transition-colors cursor-pointer ${
              currentPage === 'home'
                ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            Home
          </button>
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 font-display text-sm uppercase tracking-[0.18em] rounded-md transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--primary)]/15 text-[var(--primary)]'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={handleApplyClick}
            className="text-left px-3 py-2.5 font-display text-sm uppercase tracking-[0.18em] rounded-md text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
          >
            Apply
          </button>
          <a
            href={TAVERN_INFO.orderOnlineHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 px-3 py-2.5 font-display text-sm uppercase tracking-[0.18em] text-[var(--primary)] hover:underline underline-offset-4"
          >
            Order online
          </a>
          <div className="mt-2 flex items-center gap-3 px-3 pt-2.5 border-t border-[var(--border)]">
            <a
              href={TAVERN_INFO.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tavern on 3 on Facebook"
              className="inline-flex items-center justify-center rounded-lg hover:-translate-y-0.5 transition-transform duration-150 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
            >
              <Facebook3DIcon className="size-10" />
            </a>
            <a
              href={TAVERN_INFO.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tavern on 3 on Instagram"
              className="inline-flex items-center justify-center rounded-lg hover:-translate-y-0.5 transition-transform duration-150 drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)]"
            >
              <Instagram3DIcon className="size-10" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
