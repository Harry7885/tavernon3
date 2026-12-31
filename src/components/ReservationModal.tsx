import { useEffect, useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, X } from 'lucide-react';
import { TAVERN_INFO } from '../data/tavernData';

interface ReservationModalProps {
  isOpen: boolean;
  initialNote?: string;
  onClose: () => void;
}

const MODAL_TIMES = [
  '11:00 AM',
  '11:30 AM',
  '12:30 PM',
  '1:30 PM',
  '5:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
];

export function ReservationModal({
  isOpen,
  initialNote = '',
  onClose,
}: ReservationModalProps) {
  const todayStr = new Date().toISOString().split('T')[0];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('6:30 PM');
  const [partySize, setPartySize] = useState('2');
  const [note, setNote] = useState(initialNote);
  const [error, setError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setNote(initialNote);
  }, [initialNote]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isSubmitting, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name for the table.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address for your confirmation.');
      return;
    }
    if (!date) {
      setError('Please select a date.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          date,
          time,
          partySize,
          note: note.trim(),
        }),
      });
      const result: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        const message =
          typeof result === 'object' &&
          result !== null &&
          'error' in result &&
          typeof result.error === 'string'
            ? result.error
            : 'We could not send your reservation request. Please try again.';
        throw new Error(message);
      }
      setConfirmed(true);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'We could not send your reservation request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseAndReset = () => {
    if (isSubmitting) return;
    setConfirmed(false);
    setError(null);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reserve-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleCloseAndReset();
      }}
    >
      <div className="w-full max-w-lg bg-[#201a16] border border-[rgba(217,168,84,0.35)] rounded-lg p-6 sm:p-8 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[rgba(244,239,228,0.12)]">
          <div>
            <p className="tavern-eyebrow">
              {TAVERN_INFO.name} · {TAVERN_INFO.cityStateZip}
            </p>
            <h2
              id="reserve-modal-title"
              className="mt-1 font-display text-3xl font-semibold text-[#f4efe4]"
            >
              Reserve a Table
            </h2>
          </div>

          <button
            type="button"
            onClick={handleCloseAndReset}
            disabled={isSubmitting}
            aria-label="Close reservation dialog"
            className="p-2 -mr-2 text-[#c2b6a3] hover:text-[#f4efe4] disabled:opacity-50 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="mt-6 space-y-5">
            <div className="p-5 bg-emerald-950/50 border border-emerald-500/40 rounded-md flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-sm text-emerald-100">
                <p className="font-semibold">Reservation Request Received</p>
                <p className="mt-1 leading-relaxed text-emerald-200/90">
                  We emailed your request for{' '}
                  <strong className="tabular-nums">{partySize}</strong>{' '}
                  {partySize === '1' ? 'guest' : 'guests'} on{' '}
                  <strong className="tabular-nums">{date}</strong> at{' '}
                  <strong className="tabular-nums">{time}</strong> under{' '}
                  <strong>{name.trim()}</strong> to{' '}
                  <strong>{email.trim()}</strong>. This is a request, not a
                  confirmed reservation.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCloseAndReset}
                className="px-5 py-2.5 font-display text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {error && (
              <div
                role="alert"
                className="p-3 rounded-md bg-red-950/60 border border-red-400/40 flex items-center gap-2 text-sm text-red-200"
              >
                <AlertCircle
                  className="w-4 h-4 text-red-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-email"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="modal-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
              >
                Phone (Optional)
              </label>
              <input
                id="modal-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(860) 555-0192"
                className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="modal-date"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Date
                </label>
                <input
                  id="modal-date"
                  type="date"
                  min={todayStr}
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] tabular-nums focus:outline-none focus:border-[#d9a854]"
                />
              </div>

              <div>
                <label
                  htmlFor="modal-time"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Time
                </label>
                <select
                  id="modal-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] tabular-nums focus:outline-none focus:border-[#d9a854]"
                >
                  {MODAL_TIMES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="modal-guests"
                  className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                >
                  Guests
                </label>
                <select
                  id="modal-guests"
                  value={partySize}
                  onChange={(e) => setPartySize(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] tabular-nums focus:outline-none focus:border-[#d9a854]"
                >
                  {['1', '2', '3', '4', '5', '6', '8'].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === '1' ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-note"
                className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
              >
                Seating or Note (Optional)
              </label>
              <input
                id="modal-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Booth, bar high-top, or brunch request"
                className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
              />
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(244,239,228,0.1)]">
              <div className="flex items-center gap-4 text-xs">
                <a
                  href={TAVERN_INFO.openTableHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#d9a854] hover:text-[#e5b96b] underline underline-offset-4"
                >
                  <span>Book on OpenTable</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
                <a
                  href={TAVERN_INFO.phoneHref}
                  className="text-[#c2b6a3] hover:text-[#f4efe4] underline underline-offset-4 tabular-nums"
                >
                  {TAVERN_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCloseAndReset}
                  disabled={isSubmitting}
                  className="px-4 py-2 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] hover:text-[#f4efe4] rounded-md transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2.5 font-display text-xs sm:text-sm uppercase tracking-[0.14em] bg-[#d9a854] hover:bg-[#e5b96b] disabled:opacity-60 disabled:cursor-wait text-[#181411] font-medium rounded-md transition-colors cursor-pointer min-h-[40px]"
                >
                  {isSubmitting ? 'Sending Request...' : 'Request Table'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
