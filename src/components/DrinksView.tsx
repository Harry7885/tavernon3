import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  DRINK_CATEGORIES,
  PageRoute,
  TAVERN_IMAGES,
} from '../data/tavernData';
import { ResilientImage } from './ResilientImage';

interface DrinksViewProps {
  onNavigate: (page: PageRoute) => void;
  onOpenReserve: (note?: string) => void;
}

type DrinkTab = 'all' | 'signature' | 'seasonal' | 'wine' | 'beer';

export function DrinksView({ onNavigate, onOpenReserve }: DrinksViewProps) {
  const [activeTab, setActiveTab] = useState<DrinkTab>('all');
  const [query, setQuery] = useState('');

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DRINK_CATEGORIES.filter(
      (cat) => activeTab === 'all' || cat.id === activeTab
    )
      .map((cat) => {
        if (!q) return cat;
        return {
          ...cat,
          items: cat.items.filter(
            (i) =>
              i.name.toLowerCase().includes(q) ||
              (i.description && i.description.toLowerCase().includes(q))
          ),
        };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeTab, query]);

  return (
    <div className="pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">Behind the bar</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Cocktails, wine &amp; beer
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          Signature martinis, barrel-aged bourbon pours, seasonal specials, and
          rotating Connecticut craft drafts.
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Featured Bar Banner */}
        <div className="grid gap-8 items-stretch md:grid-cols-12 rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass overflow-hidden mb-10">
          <div className="md:col-span-5 relative min-h-[240px]">
            <ResilientImage
              src={TAVERN_IMAGES.oldFashioned}
              alt="Tavern Old Fashioned cocktails served with orange twists on dark wood bar"
              fallbackLabel="Behind the Bar"
              className="w-full h-full object-cover md:absolute md:inset-0"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            <p className="tavern-eyebrow">House Pours &amp; Drafts</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#f4efe4]">
              Tavern Old Fashioned &amp; Tito&apos;s on Tap
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#c2b6a3] leading-relaxed">
              From our signature Spicy Cucumber Tavernita and On 3 Espresso
              Martini to 16 rotating regional drafts and Sycamore Lane wines.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="tavern-glass rounded-lg border border-[rgba(244,239,228,0.14)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Drink categories"
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0"
          >
            {(
              [
                { id: 'all', label: 'All Lists' },
                { id: 'signature', label: 'Signature Drinks' },
                { id: 'seasonal', label: 'Seasonal' },
                { id: 'wine', label: 'Wine & Sangria' },
                { id: 'beer', label: 'Drafts & Bottles' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 font-display text-xs uppercase tracking-[0.14em] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#d9a854] text-[#181411] font-medium'
                    : 'bg-[#181411]/60 text-[#c2b6a3] border border-[rgba(244,239,228,0.14)] hover:text-[#f4efe4]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative sm:w-64">
            <Search
              className="w-4 h-4 text-[#c2b6a3] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cocktails or wine..."
              aria-label="Search drinks"
              className="w-full pl-9 pr-8 py-2 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#c2b6a3] hover:text-[#f4efe4] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Drink Lists */}
        <div className="divide-y divide-[rgba(244,239,228,0.1)]">
          {filteredSections.map((section) => (
            <section key={section.id} className="py-12">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#d9a854]">
                {section.label}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#c2b6a3]">
                {section.subtitle}
              </p>
              <div className="gold-rule mt-5 mb-8 w-full" />

              <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                {section.items.map((item) => (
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
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenReserve('Bar seating or cocktails')}
            className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
          >
            Reserve a Table
          </button>
          <button
            type="button"
            onClick={() => onNavigate('happy-hour')}
            className="px-6 py-3 font-display text-sm uppercase tracking-[0.14em] border border-[rgba(244,239,228,0.25)] hover:border-[#d9a854] text-[#f4efe4] rounded-md transition-colors cursor-pointer"
          >
            Happy Hour Deals
          </button>
        </div>
      </div>
    </div>
  );
}
