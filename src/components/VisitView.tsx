import { FormEvent, useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Gift,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
} from 'lucide-react';
import { TAVERN_INFO } from '../data/tavernData';

interface VisitViewProps {
  onOpenReserve: (note?: string) => void;
}

const DEFAULT_TAVERN_COORDS = { lat: 41.644784, lng: -72.6771227 };
const HAS_MAPS_API_KEY = Boolean(
  (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined)?.trim()
);

export function VisitView({ onOpenReserve }: VisitViewProps) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [topic, setTopic] = useState('Private Party & Event Booking');
  const [date, setDate] = useState(todayStr);
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const tavernCoords = DEFAULT_TAVERN_COORDS;
  const mapsDirectionsHref = TAVERN_INFO.mapsHref;

  const validateContact = (val: string) => {
    const trimmed = val.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    const isPhone = trimmed.replace(/\D/g, '').length >= 10;
    return isEmail || isPhone;
  };

  const handleInquirySubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!validateContact(contact)) {
      setError('Please enter a valid email address or 10-digit phone number.');
      return;
    }
    if (!date) {
      setError('Please select a preferred date.');
      return;
    }

    setSentMessage(
      `${topic} request for ${date} recorded for ${name.trim()}. We will follow up via ${contact.trim()}.`
    );
  };

  return (
    <div className="pb-20">
      <div className="mx-auto max-w-3xl px-4 pt-12 pb-10 text-center sm:px-6 lg:pt-20">
        <p className="tavern-eyebrow">{TAVERN_INFO.cityState}</p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-semibold text-[#f4efe4]">
          Visit Us
        </h1>
        <div className="gold-rule mx-auto mt-6 w-24" />
        <p className="mt-6 text-base sm:text-lg text-[#c2b6a3]">
          {TAVERN_INFO.street}, {TAVERN_INFO.cityState}
        </p>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Top Two-Column Reservation + Hours */}
        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-lg border border-[#d9a854]/55 tavern-glass p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <Calendar className="w-7 h-7 text-[#d9a854]" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-[#f4efe4]">
                Make a Reservation
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#c2b6a3] leading-relaxed">
                Request a table directly, book online through OpenTable, or call
                the host stand for same-day parties.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenReserve('')}
                className="px-6 py-2.5 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
              >
                Reserve a Table
              </button>
              <a
                href={TAVERN_INFO.openTableHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 font-display text-sm uppercase tracking-[0.14em] border border-[rgba(244,239,228,0.25)] hover:border-[#d9a854] text-[#f4efe4] rounded-md transition-colors"
              >
                OpenTable
              </a>
              <a
                href={TAVERN_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 font-display text-sm uppercase tracking-[0.14em] border border-[rgba(244,239,228,0.25)] hover:border-[#d9a854] text-[#f4efe4] rounded-md transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#d9a854]" aria-hidden="true" />
                {TAVERN_INFO.phoneDisplay}
              </a>
            </div>
          </section>

          <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7 sm:p-9">
            <h2 className="font-display text-3xl font-semibold text-[#f4efe4]">
              Hours
            </h2>
            <dl className="mt-5 divide-y divide-[rgba(244,239,228,0.1)]">
              {TAVERN_INFO.hours.map((entry) => (
                <div
                  key={entry.label}
                  className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-3"
                >
                  <dt className="text-sm sm:text-base text-[#c2b6a3]">
                    {entry.label}
                  </dt>
                  <dd className="font-display tracking-wide text-[#f4efe4] tabular-nums">
                    {entry.time}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* 3 Service Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7">
            <ShoppingBag className="w-6 h-6 text-[#d9a854]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-medium text-[#f4efe4]">
              Take Out
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#c2b6a3]">
              Order online and pick up fresh at the Tavern.
            </p>
            <a
              href={TAVERN_INFO.orderOnlineHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-display text-sm uppercase tracking-[0.14em] text-[#d9a854] underline underline-offset-4 hover:text-[#e5b96b]"
            >
              Order Online
            </a>
          </section>

          <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7">
            <Mail className="w-6 h-6 text-[#d9a854]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-medium text-[#f4efe4]">
              Catering &amp; Parties
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#c2b6a3]">
              Planning catering or booking an in-house party? Reach out directly.
            </p>
            <a
              href={TAVERN_INFO.emailHref}
              className="mt-4 inline-block text-sm break-all text-[#d9a854] underline underline-offset-4 hover:text-[#e5b96b]"
            >
              {TAVERN_INFO.email}
            </a>
          </section>

          <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7">
            <Gift className="w-6 h-6 text-[#d9a854]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-medium text-[#f4efe4]">
              Gift Cards
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#c2b6a3]">
              Treat someone to burgers, cocktails, or weekend brunch at the Tavern.
            </p>
            <a
              href={TAVERN_INFO.giftCardHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-display text-sm uppercase tracking-[0.14em] text-[#d9a854] underline underline-offset-4 hover:text-[#e5b96b]"
            >
              Buy a Gift Card
            </a>
          </section>
        </div>

        {/* Catering / Events / Live Music Inquiry Form */}
        <section className="rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass p-7 sm:p-9">
          <p className="tavern-eyebrow">Events, Catering &amp; Live Music</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#f4efe4]">
            Send an Event or Performer Inquiry
          </h2>

          {sentMessage ? (
            <div
              role="status"
              className="mt-6 rounded-md border border-emerald-500/40 bg-emerald-950/50 p-5 flex items-start gap-3"
            >
              <CheckCircle2
                className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-medium text-emerald-100">
                  {sentMessage}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSentMessage(null);
                    setDetails('');
                  }}
                  className="mt-3 font-display text-xs uppercase tracking-[0.14em] text-[#d9a854] underline underline-offset-4 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleInquirySubmit}
              noValidate
              className="mt-6 space-y-4"
            >
              {error && (
                <div
                  role="alert"
                  className="rounded-md border border-red-400/40 bg-red-950/50 p-3.5 flex items-center gap-2 text-sm text-red-200"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label
                    htmlFor="inquiry-name"
                    className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Miller"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-contact"
                    className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                  >
                    Email or Phone
                  </label>
                  <input
                    id="inquiry-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="inquiry-topic"
                    className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] focus:outline-none focus:border-[#d9a854]"
                  >
                    <option value="Private Party & Event Booking">
                      Private Party &amp; Event Booking
                    </option>
                    <option value="Catering Order Inquiry">
                      Catering Order Inquiry
                    </option>
                    <option value="Friday Live Music Booking">
                      Friday Live Music Booking
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-date"
                    className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="inquiry-date"
                    type="date"
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] tabular-nums focus:outline-none focus:border-[#d9a854]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="inquiry-details"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Details (Guest Count, Catering Trays, or Band Links)
                </label>
                <textarea
                  id="inquiry-details"
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share estimated guest count, timing, or set details..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
                >
                  Send Inquiry
                </button>
              </div>
            </form>
          )}
        </section>

        {/* Interactive Google Map */}
        <section className="overflow-hidden rounded-lg border border-[rgba(244,239,228,0.14)] tavern-glass">
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-[rgba(244,239,228,0.12)]">
            <div className="flex items-center gap-2.5">
              <MapPin
                className="w-5 h-5 text-[#d9a854] shrink-0"
                aria-hidden="true"
              />
              <div>
                <h2 className="font-display text-xl font-medium text-[#f4efe4]">
                  {TAVERN_INFO.fullName}
                </h2>
                <p className="text-xs sm:text-sm text-[#c2b6a3]">
                  {TAVERN_INFO.street}, {TAVERN_INFO.cityStateZip}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={mapsDirectionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 font-display text-xs uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors"
              >
                Get Directions
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {HAS_MAPS_API_KEY ? (
            <div className="w-full h-80 sm:h-96">
              <GoogleMap
                mapId="DEMO_MAP_ID"
                defaultCenter={tavernCoords}
                defaultZoom={16}
                gestureHandling="cooperative"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className="size-full"
              >
                <AdvancedMarker
                  ref={markerRef}
                  position={tavernCoords}
                  onClick={() => setInfoOpen((open) => !open)}
                  title={TAVERN_INFO.fullName}
                >
                  <Pin
                    background="#d9a854"
                    borderColor="#181411"
                    glyphColor="#181411"
                    scale={1.15}
                  />
                </AdvancedMarker>

                {infoOpen && marker && (
                  <InfoWindow
                    anchor={marker}
                    onCloseClick={() => setInfoOpen(false)}
                    maxWidth={260}
                    headerContent={
                      <span className="font-semibold text-sm text-[#181411]">
                        {TAVERN_INFO.fullName}
                      </span>
                    }
                  >
                    <div className="pr-1 pb-1 text-[#181411]">
                      <p className="text-xs text-stone-700">
                        {TAVERN_INFO.street}, {TAVERN_INFO.cityStateZip}
                      </p>
                      <a
                        href={mapsDirectionsHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-xs font-semibold text-amber-800 underline"
                      >
                        Directions on Google Maps
                      </a>
                    </div>
                  </InfoWindow>
                )}
              </GoogleMap>
            </div>
          ) : (
            <iframe
              title="Map showing Tavern on 3 at 950 Cromwell Ave, Rocky Hill, Connecticut"
              src={TAVERN_INFO.mapsEmbedSrc}
              loading="lazy"
              className="w-full h-72 sm:h-96 border-0 grayscale contrast-125 opacity-90"
            />
          )}
        </section>
      </div>
    </div>
  );
}
