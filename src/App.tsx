/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { ApplyFormTab, ApplyModal } from './components/ApplyModal';
import { BrunchView } from './components/BrunchView';
import { DrinksView } from './components/DrinksView';
import { EntertainmentView } from './components/EntertainmentView';
import { Footer } from './components/Footer';
import { HappyHourView } from './components/HappyHourView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MenuView } from './components/MenuView';
import { PromotionView } from './components/PromotionView';
import { ReservationModal } from './components/ReservationModal';
import { VisitView } from './components/VisitView';
import { RockyHillFoodView } from './components/RockyHillFoodView';
import { PageRoute, TAVERN_IMAGES } from './data/tavernData';

const VALID_PAGES: PageRoute[] = [
  'home',
  'menu',
  'drinks',
  'happy-hour',
  'brunch',
  'entertainment',
  'promotion',
  'visit',
  'rocky-hill-food',
];

const MAPS_API_KEY =
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim() ||
  '';

function getInitialPage(): PageRoute {
  if (window.location.pathname === '/rocky-hill-food') {
    return 'rocky-hill-food';
  }
  const hash = window.location.hash.replace(/^#\/?/, '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applyTab, setApplyTab] = useState<ApplyFormTab>('job');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalNote, setModalNote] = useState('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.pathname === '/rocky-hill-food') {
        setCurrentPage('rocky-hill-food');
        return;
      }
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (hash === 'apply') {
        setApplyTab('job');
        setApplyModalOpen(true);
        return;
      }
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  useEffect(() => {
    const description =
      document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canonical =
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (currentPage === 'rocky-hill-food') {
      document.title = 'Rocky Hill Food | Tavern on 3';
      description?.setAttribute(
        'content',
        'Looking for great Rocky Hill food? Visit Tavern on 3 for modern American fare, burgers, shareable starters, cocktails, takeout, and live entertainment.'
      );
      canonical?.setAttribute(
        'href',
        'https://tavernon3.com/rocky-hill-food'
      );
    } else {
      document.title =
        'Tavern on 3 | Rocky Hill, CT Restaurant, Bar & Grill';
      description?.setAttribute(
        'content',
        'bars & pubs in rocky hill, food near rocky hill, and bar and grill rocky hill, visit Tavern on 3 for modern American fare, cocktails & live music.'
      );
      canonical?.setAttribute('href', 'https://tavernon3.com/');
    }
  }, [currentPage]);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (page === 'rocky-hill-food') {
      if (window.location.pathname !== '/rocky-hill-food') {
        window.history.pushState(null, '', '/rocky-hill-food');
      }
    } else {
      const nextUrl = page === 'home' ? '/' : `/#${page}`;
      window.history.pushState(null, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenApply = (tab: ApplyFormTab = 'job') => {
    setApplyTab(tab);
    setApplyModalOpen(true);
  };

  const handleOpenReserve = (defaultNote = '') => {
    setModalNote(defaultNote);
    setModalOpen(true);
  };

  const appShell = (
    <div className="relative min-h-screen flex flex-col text-[var(--foreground)]">
      {/* Fixed full-viewport Tavern on 3 bar photo background matching reference */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh"
      >
        <img
          src={TAVERN_IMAGES.heroBar}
          alt=""
          className="size-full object-cover"
        />
        <div className="absolute inset-0 bg-[var(--background)] opacity-[var(--photo-dim)]" />
      </div>

      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenReserve={() => handleOpenReserve('')}
        onOpenApply={() => handleOpenApply('job')}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenReserve={handleOpenReserve}
          />
        )}
        {currentPage === 'menu' && (
          <MenuView onOpenReserve={handleOpenReserve} />
        )}
        {currentPage === 'drinks' && (
          <DrinksView
            onNavigate={handleNavigate}
            onOpenReserve={handleOpenReserve}
          />
        )}
        {currentPage === 'happy-hour' && (
          <HappyHourView
            onNavigate={handleNavigate}
            onOpenReserve={handleOpenReserve}
          />
        )}
        {currentPage === 'brunch' && (
          <BrunchView onOpenReserve={handleOpenReserve} />
        )}
        {currentPage === 'entertainment' && (
          <EntertainmentView
            onOpenReserve={handleOpenReserve}
            onOpenApply={handleOpenApply}
          />
        )}
        {currentPage === 'promotion' && <PromotionView />}
        {currentPage === 'visit' && (
          <VisitView onOpenReserve={handleOpenReserve} />
        )}
        {currentPage === 'rocky-hill-food' && (
          <RockyHillFoodView
            onNavigate={handleNavigate}
            onOpenReserve={handleOpenReserve}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenApply={() => handleOpenApply('job')}
      />

      <ReservationModal
        isOpen={modalOpen}
        initialNote={modalNote}
        onClose={() => setModalOpen(false)}
      />

      <ApplyModal
        isOpen={applyModalOpen}
        initialTab={applyTab}
        onClose={() => setApplyModalOpen(false)}
      />
    </div>
  );

  if (!MAPS_API_KEY) {
    return appShell;
  }

  return (
    <APIProvider
      apiKey={MAPS_API_KEY}
      language="en"
      region="US"
      libraries={['marker']}
      onError={(err) => {
        const msg = err instanceof Error ? err.message : String(err ?? '');
        if (/OverQuota|QuotaExceeded|429|RESOURCE_EXHAUSTED/i.test(msg)) {
          setQuotaExceeded(true);
        }
      }}
    >
      {appShell}
    </APIProvider>
  );
}
