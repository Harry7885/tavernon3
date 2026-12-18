import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, Search, X } from 'lucide-react';
import {
  MAIN_MENU_CATEGORIES,
  MenuCategoryId,
  TAVERN_INFO,
} from '../data/tavernData';

interface MenuViewProps {
  onOpenReserve: (note?: string) => void;
}

export function MenuView({ onOpenReserve }: MenuViewProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>(
    MAIN_MENU_CATEGORIES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navListRef = useRef<HTMLUListElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const isManualScrollRef = useRef(false);

  const visibleCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return MAIN_MENU_CATEGORIES;

    return MAIN_MENU_CATEGORIES.map((cat) => {
      const matchingItems = cat.items.filter(
        (item) =>
          item.name.toLowerCase().includes(query) ||
          (item.description &&
            item.description.toLowerCase().includes(query)) ||
          (item.note && item.note.toLowerCase().includes(query))
      );
      return { ...cat, items: matchingItems };
    }).filter((cat) => cat.items.length > 0);
  }, [searchQuery]);

  // Track active section while scrolling and toggle subtle back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchQuery.trim()) return;

    const sectionEls = MAIN_MENU_CATEGORIES.map((cat) =>
      document.getElementById(cat.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sectionEls.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualScrollRef.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );
        if (visible.length > 0) {
          const nextId = visible[0].target.id as MenuCategoryId;
          setActiveCategory(nextId);
        }
      },
      {
        rootMargin: '-140px 0px -65% 0px',
        threshold: 0,
      }
    );

    sectionEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [searchQuery]);

  // Keep active tab scrolled horizontally into view inside the sticky bar without disrupting vertical page scroll
  useEffect(() => {
    const navList = navListRef.current;
    const tabEl = tabRefs.current[activeCategory];
    if (navList && tabEl) {
      const targetLeft =
        tabEl.offsetLeft - navList.clientWidth / 2 + tabEl.clientWidth / 2;
      navList.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: 'smooth',
      });
    }
  }, [activeCategory]);

  const scrollToSection = (categoryId: MenuCategoryId) => {
    setActiveCategory(categoryId);

    const performScroll = () => {
      const target = document.getElementById(categoryId);
      if (!target) return;
      isManualScrollRef.current = true;
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        isManualScrollRef.current = false;
      }, 700);
    };

    if (searchQuery.trim()) {
      setSearchQuery('');
      requestAnimationFrame(() => requestAnimationFrame(performScroll));
    } else {
      performScroll();
    }
  };

  return (
    <div className="pb-20">
      {/* Page Intro matching lovable.app */}
      <div className="mx-auto max-w-3xl px-4 pb-10 pt-12 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Lunch &amp; dinner</p>
        <h1 className="mt-4 font-display text-5xl font-semibold text-[#f4efe4] sm:text-6xl">
          The menu
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-lg text-[var(--muted-foreground)]">
          Served all day. Take out and catering available.
        </p>
      </div>

      {/* Sticky Section Nav Bar matching lovable.app */}
      <nav
        aria-label="Menu sections"
        className="sticky top-16 z-30 border-y border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-sm lg:top-20"
      >
        <ul
          ref={navListRef}
          className="mx-auto flex max-w-6xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-5"
        >
          {MAIN_MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id && !searchQuery;
            return (
              <li key={category.id} className="shrink-0">
                <button
                  ref={(el) => {
                    tabRefs.current[category.id] = el;
                  }}
                  type="button"
                  onClick={() => scrollToSection(category.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`block rounded-md px-3 py-2 font-display text-sm uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[var(--secondary)] text-[var(--primary)]'
                      : 'text-[var(--muted-foreground)] hover:bg-[var(--secondary)] hover:text-[var(--primary)]'
                  }`}
                >
                  {category.label}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
        {/* Compact Search Strip */}
        <div className="pt-8 flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-md">
            <Search
              className="w-4 h-4 text-[var(--muted-foreground)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search burgers, wings, short rib, salads..."
              aria-label="Search full menu"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#181411]/85 border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#c2b6a3] hover:text-[#f4efe4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {showBackToTop && (
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[#181411]/80 px-3.5 py-2 font-display text-xs uppercase tracking-widest text-[var(--primary)] hover:border-[var(--primary)] transition-colors cursor-pointer"
            >
              <ArrowUp className="size-3.5" aria-hidden="true" />
              Top
            </button>
          )}
        </div>

        {/* Menu Sections */}
        {visibleCategories.length === 0 ? (
          <div className="mt-10 tavern-glass border border-[var(--border)] rounded-lg p-12 text-center">
            <h2 className="font-display text-2xl text-[#f4efe4]">
              No menu items match &ldquo;{searchQuery.trim()}&rdquo;
            </h2>
            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Try clearing your search to browse all sections.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="mt-5 px-5 py-2.5 font-display text-xs uppercase tracking-[0.14em] bg-[var(--primary)] text-[var(--primary-foreground)] font-medium rounded-md cursor-pointer"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div>
            {visibleCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                className="scroll-mt-32 pt-14 lg:scroll-mt-36"
              >
                <h2 className="font-display text-4xl font-semibold text-[var(--primary)]">
                  {category.label}
                </h2>
                {category.subtitle && (
                  <p className="mt-3 max-w-3xl italic text-[var(--muted-foreground)] leading-relaxed">
                    {category.subtitle}
                  </p>
                )}
                <div className="gold-rule mb-8 mt-5 w-full" />

                <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                  {category.items.map((item) => (
                    <li
                      key={`${category.id}-${item.name}`}
                      className="border-b border-[var(--border)]/60 pb-5"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <h3 className="text-xl font-medium text-[#f4efe4]">
                            {item.name}
                          </h3>
                          {item.note && (
                            <span className="text-xs font-display uppercase tracking-wider text-[var(--muted-foreground)]">
                              {item.note}
                            </span>
                          )}
                        </div>
                        <span className="font-display text-lg font-medium text-[var(--primary)] tabular-nums shrink-0">
                          {item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className="mt-1.5 text-base text-[var(--muted-foreground)] leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>

                {category.footerNote && (
                  <div className="mt-8 rounded-lg border border-[var(--border)] tavern-glass p-6">
                    <p className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">
                      {category.footerNote}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>
        )}

        {/* Bottom CTA with Order Online before Reserve a Table */}
        <div className="mt-16 rounded-lg border border-[var(--primary)]/50 tavern-glass p-8 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#f4efe4]">
            Hungry yet?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--muted-foreground)]">
            Join us on Cromwell Avenue or order online for quick neighborhood
            pick-up.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={TAVERN_INFO.orderOnlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 font-display text-sm uppercase tracking-widest border border-[var(--border)] bg-[var(--background)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] text-[#f4efe4] rounded-md transition-colors"
            >
              Order online
            </a>
            <button
              type="button"
              onClick={() => onOpenReserve('Dinner table reservation')}
              className="px-6 py-3 font-display text-sm uppercase tracking-widest bg-[var(--primary)] text-[var(--primary-foreground)] hover:opacity-90 font-medium rounded-md transition-opacity cursor-pointer"
            >
              Reserve a table
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
