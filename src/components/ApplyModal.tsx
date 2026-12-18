import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  Briefcase,
  Check,
  CheckCircle2,
  FileText,
  Mail,
  Music,
  Phone,
  Upload,
  X,
} from 'lucide-react';
import { TAVERN_INFO } from '../data/tavernData';

export type ApplyFormTab = 'job' | 'entertainment';

interface ApplyModalProps {
  isOpen: boolean;
  initialTab?: ApplyFormTab;
  onClose: () => void;
}

const JOB_POSITIONS = [
  'Host/Hostess',
  'Server',
  'Bartender',
  'Busser',
  'Line cook',
  'Fry cook',
  'Dishwasher',
  'Other',
] as const;

const AVAILABILITY_TYPES = [
  'Full-Time',
  'Part-Time',
  'Weekends & Evenings',
  'Flexible',
] as const;

const ENTERTAINMENT_TYPES = [
  'Band',
  'Solo act',
  'DJ',
  'Comedian',
  'Promotional/Charity Event',
  'Private Party',
  'Other',
] as const;

const PREFERRED_NIGHTS = [
  'Friday Live Music (6–9 PM)',
  'Saturday Night',
  'Private / Special Event',
  'Flexible',
] as const;

type ApplicationFields = Record<string, string | string[]>;

async function encodeFile(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  let binary = '';
  for (let offset = 0; offset < bytes.length; offset += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000));
  }
  return btoa(binary);
}

async function sendApplication(
  type: ApplyFormTab,
  fields: ApplicationFields,
  attachment?: File | null
): Promise<void> {
  const response = await fetch('/api/applications', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      type,
      fields,
      ...(attachment
        ? {
            attachment: {
              filename: attachment.name,
              content: await encodeFile(attachment),
            },
          }
        : {}),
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
        : 'We could not send your application. Please try again.';
    throw new Error(message);
  }
}

export function ApplyModal({
  isOpen,
  initialTab = 'job',
  onClose,
}: ApplyModalProps) {
  const [activeTab, setActiveTab] = useState<ApplyFormTab>(initialTab);
  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
      setJobError(null);
      setEntError(null);
      setJobSubmitted(null);
      setEntSubmitted(null);
    }
  }, [isOpen, initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  // ---------------- Job Application State ----------------
  const [jobFirstName, setJobFirstName] = useState('');
  const [jobLastName, setJobLastName] = useState('');
  const [jobEmail, setJobEmail] = useState('');
  const [jobPhone, setJobPhone] = useState('');
  const [jobPositions, setJobPositions] = useState<string[]>([]);
  const [jobStartDate, setJobStartDate] = useState(todayStr);
  const [jobSchedule, setJobSchedule] = useState<string>('Flexible');
  const [jobResumeText, setJobResumeText] = useState('');
  const [jobResumeLink, setJobResumeLink] = useState('');
  const [jobResumeFile, setJobResumeFile] = useState<File | null>(null);
  const [jobResumeFileName, setJobResumeFileName] = useState<string | null>(
    null
  );
  const [jobCoverLetter, setJobCoverLetter] = useState('');
  const [jobError, setJobError] = useState<string | null>(null);
  const [isSubmittingJob, setIsSubmittingJob] = useState(false);
  const [jobSubmitted, setJobSubmitted] = useState<{
    fullName: string;
    email: string;
    phone: string;
    positions: string[];
    startDate: string;
    schedule: string;
  } | null>(null);

  // ---------------- Entertainment Signup State ----------------
  const [entFirstName, setEntFirstName] = useState('');
  const [entLastName, setEntLastName] = useState('');
  const [entEmail, setEntEmail] = useState('');
  const [entPhone, setEntPhone] = useState('');
  const [entGroupName, setEntGroupName] = useState('');
  const [entTypes, setEntTypes] = useState<string[]>([]);
  const [entGenre, setEntGenre] = useState('');
  const [entPortfolioUrl, setEntPortfolioUrl] = useState('');
  const [entRate, setEntRate] = useState('');
  const [entNights, setEntNights] = useState<string>('Friday Live Music (6–9 PM)');
  const [entNotes, setEntNotes] = useState('');
  const [entError, setEntError] = useState<string | null>(null);
  const [isSubmittingEnt, setIsSubmittingEnt] = useState(false);
  const [entSubmitted, setEntSubmitted] = useState<{
    fullName: string;
    groupName: string;
    email: string;
    phone: string;
    types: string[];
    genre: string;
    rate: string;
  } | null>(null);

  if (!isOpen) return null;

  const isValidEmail = (val: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());

  const isValidPhone = (val: string) =>
    val.trim().replace(/\D/g, '').length >= 10;

  const toggleSelection = (
    item: string,
    list: string[],
    setter: (next: string[]) => void
  ) => {
    setter(
      list.includes(item) ? list.filter((i) => i !== item) : [...list, item]
    );
  };

  const handleResumeFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setJobResumeFile(null);
      setJobResumeFileName(null);
      return;
    }
    if (
      !/\.(pdf|doc|docx|txt)$/i.test(file.name) ||
      file.size > 8 * 1024 * 1024
    ) {
      setJobResumeFile(null);
      setJobResumeFileName(null);
      setJobError('Choose a PDF, DOC, DOCX, or TXT resume no larger than 8 MB.');
      e.target.value = '';
      return;
    }
    setJobError(null);
    setJobResumeFile(file);
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    setJobResumeFileName(`${file.name} (${sizeKb} KB)`);
  };

  const handleClose = () => {
    setJobError(null);
    setEntError(null);
    onClose();
  };

  const handleJobSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setJobError(null);

    if (jobFirstName.trim().length < 1 || jobLastName.trim().length < 1) {
      setJobError('Please enter your first and last name.');
      return;
    }
    if (!isValidEmail(jobEmail)) {
      setJobError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(jobPhone)) {
      setJobError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (jobPositions.length === 0) {
      setJobError('Please select at least one position you are interested in.');
      return;
    }
    if (!jobStartDate) {
      setJobError('Please choose your available starting date.');
      return;
    }
    const hasResume =
      jobResumeText.trim().length >= 10 ||
      jobResumeLink.trim().length >= 6 ||
      Boolean(jobResumeFileName);
    if (!hasResume) {
      setJobError(
        'Please paste your resume, attach a resume file, or provide a LinkedIn/resume link.'
      );
      return;
    }

    const fullName = `${jobFirstName.trim()} ${jobLastName.trim()}`;
    setIsSubmittingJob(true);
    try {
      await sendApplication(
        'job',
        {
          Name: fullName,
          Email: jobEmail.trim(),
          Phone: jobPhone.trim(),
          'Position(s)': jobPositions,
          'Available Start Date': jobStartDate,
          'Preferred Schedule': jobSchedule,
          'Resume / Profile Link': jobResumeLink.trim() || 'Not provided',
          'Resume Attachment': jobResumeFile?.name || 'Not attached',
          'Cover Letter': jobCoverLetter.trim() || 'Not provided',
          'Pasted Resume': jobResumeText.trim() || 'Not provided',
        },
        jobResumeFile
      );
      setJobSubmitted({
        fullName,
        email: jobEmail.trim(),
        phone: jobPhone.trim(),
        positions: jobPositions,
        startDate: jobStartDate,
        schedule: jobSchedule,
      });
    } catch (error) {
      setJobError(
        error instanceof Error
          ? error.message
          : 'We could not send your application. Please try again.'
      );
    } finally {
      setIsSubmittingJob(false);
    }
  };

  const handleEntSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEntError(null);

    if (entFirstName.trim().length < 1 || entLastName.trim().length < 1) {
      setEntError('Please enter your first and last name.');
      return;
    }
    if (!isValidEmail(entEmail)) {
      setEntError('Please enter a valid email address.');
      return;
    }
    if (!isValidPhone(entPhone)) {
      setEntError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (entTypes.length === 0) {
      setEntError('Please select at least one type of entertainment.');
      return;
    }
    if (entGenre.trim().length < 2) {
      setEntError('Please enter your genre of entertainment.');
      return;
    }
    if (entPortfolioUrl.trim().length < 4) {
      setEntError('Please include a link to your social media or portfolio.');
      return;
    }
    if (entRate.trim().length < 1) {
      setEntError('Please provide your typical rate or pricing.');
      return;
    }

    const fullName = `${entFirstName.trim()} ${entLastName.trim()}`;
    const actLabel = entGroupName.trim() || fullName;
    setIsSubmittingEnt(true);
    try {
      await sendApplication('entertainment', {
        'Contact Name': fullName,
        Email: entEmail.trim(),
        Phone: entPhone.trim(),
        'Group / Individual Name': actLabel,
        'Type of Entertainment': entTypes,
        Genre: entGenre.trim(),
        'Preferred Availability': entNights,
        'Social / Portfolio Link': entPortfolioUrl.trim(),
        'Rate / Pricing': entRate.trim(),
        'Setup / Booking Notes': entNotes.trim() || 'Not provided',
      });
      setEntSubmitted({
        fullName,
        groupName: actLabel,
        email: entEmail.trim(),
        phone: entPhone.trim(),
        types: entTypes,
        genre: entGenre.trim(),
        rate: entRate.trim(),
      });
    } catch (error) {
      setEntError(
        error instanceof Error
          ? error.message
          : 'We could not send your inquiry. Please try again.'
      );
    } finally {
      setIsSubmittingEnt(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#201a16] border border-[rgba(217,168,84,0.35)] rounded-lg shadow-2xl overflow-hidden">
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 sm:px-8 border-b border-[rgba(244,239,228,0.12)] shrink-0 bg-[#201a16]">
          <div>
            <p className="tavern-eyebrow">
              Careers &amp; Live Entertainment · {TAVERN_INFO.name}
            </p>
            <h2
              id="apply-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#f4efe4]"
            >
              Apply at Tavern on 3
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close application dialog"
            className="p-2 -mr-2 text-[#c2b6a3] hover:text-[#f4efe4] rounded-md hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Modal Body */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-6">
          {/* Two-Form Switcher */}
          <div
            role="tablist"
            aria-label="Choose application form"
            className="grid gap-3.5 sm:grid-cols-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'job'}
              onClick={() => setActiveTab('job')}
              className={`text-left rounded-lg border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                activeTab === 'job'
                  ? 'border-[#d9a854] bg-[#181411] shadow-glow'
                  : 'border-[rgba(244,239,228,0.16)] bg-[#181411]/70 hover:border-[#d9a854]/60'
              }`}
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-md border ${
                  activeTab === 'job'
                    ? 'bg-[#d9a854] text-[#181411] border-[#d9a854]'
                    : 'bg-[#201a16] text-[#d9a854] border-[rgba(244,239,228,0.18)]'
                }`}
              >
                <Briefcase className="size-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg sm:text-xl font-medium text-[#f4efe4]">
                  Job Application
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#c2b6a3]">
                  Front of house, bar, &amp; kitchen crew
                </p>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'entertainment'}
              onClick={() => setActiveTab('entertainment')}
              className={`text-left rounded-lg border p-4 transition-all cursor-pointer flex items-start gap-3.5 ${
                activeTab === 'entertainment'
                  ? 'border-[#d9a854] bg-[#181411] shadow-glow'
                  : 'border-[rgba(244,239,228,0.16)] bg-[#181411]/70 hover:border-[#d9a854]/60'
              }`}
            >
              <div
                className={`flex size-10 shrink-0 items-center justify-center rounded-md border ${
                  activeTab === 'entertainment'
                    ? 'bg-[#d9a854] text-[#181411] border-[#d9a854]'
                    : 'bg-[#201a16] text-[#d9a854] border-[rgba(244,239,228,0.18)]'
                }`}
              >
                <Music className="size-4.5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-display text-lg sm:text-xl font-medium text-[#f4efe4]">
                  Entertainment Signup
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[#c2b6a3]">
                  Bands, solo acts, DJs, comedians &amp; events
                </p>
              </div>
            </button>
          </div>

          {/* Form Panel 1: Job Application */}
          {activeTab === 'job' && (
            <section role="tabpanel" aria-label="Job Application Form">
              {jobSubmitted ? (
                <div
                  role="status"
                  className="rounded-lg border border-emerald-500/45 bg-emerald-950/45 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="size-6 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-emerald-100">
                        Application Received for {jobSubmitted.fullName}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-emerald-100/90">
                        Thank you for applying for{' '}
                        <strong>{jobSubmitted.positions.join(', ')}</strong>{' '}
                        (starting {jobSubmitted.startDate} ·{' '}
                        {jobSubmitted.schedule}). Our management team will
                        contact you at {jobSubmitted.email} or{' '}
                        {jobSubmitted.phone}.
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-emerald-100/90">
                    Your application has been emailed to our management team.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setJobSubmitted(null);
                        setJobCoverLetter('');
                        setJobResumeText('');
                        setJobResumeLink('');
                        setJobResumeFile(null);
                        setJobResumeFileName(null);
                      }}
                      className="rounded-md border border-[rgba(244,239,228,0.25)] px-5 py-2.5 font-display text-xs sm:text-sm uppercase tracking-[0.14em] text-[#f4efe4] hover:border-[#d9a854] transition-colors cursor-pointer"
                    >
                      Submit Another Application
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] hover:text-[#f4efe4] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleJobSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {jobError && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-400/45 bg-red-950/55 p-3.5 flex items-center gap-2.5 text-sm text-red-200"
                    >
                      <AlertCircle
                        className="size-4 text-red-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{jobError}</span>
                    </div>
                  )}

                  {/* Contact Details */}
                  <fieldset className="space-y-4">
                    <legend className="font-display text-sm uppercase tracking-[0.16em] text-[#d9a854] border-b border-[rgba(244,239,228,0.12)] pb-2 w-full">
                      1. Applicant Information
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="job-first-name"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          First Name <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="job-first-name"
                          type="text"
                          required
                          value={jobFirstName}
                          onChange={(e) => setJobFirstName(e.target.value)}
                          placeholder="Alex"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="job-last-name"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Last Name <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="job-last-name"
                          type="text"
                          required
                          value={jobLastName}
                          onChange={(e) => setJobLastName(e.target.value)}
                          placeholder="Rivera"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="job-email"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Email Address{' '}
                          <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="job-email"
                          type="email"
                          required
                          value={jobEmail}
                          onChange={(e) => setJobEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="job-phone"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Phone <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="job-phone"
                          type="tel"
                          required
                          value={jobPhone}
                          onChange={(e) => setJobPhone(e.target.value)}
                          placeholder="(860) 555-0148"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] tabular-nums focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* Positions & Availability */}
                  <fieldset className="space-y-4">
                    <legend className="font-display text-sm uppercase tracking-[0.16em] text-[#d9a854] border-b border-[rgba(244,239,228,0.12)] pb-2 w-full">
                      2. Position(s) &amp; Availability
                    </legend>

                    <div>
                      <p className="font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-2.5">
                        Position(s) Interested In{' '}
                        <span className="text-[#d9a854]">*</span>{' '}
                        <span className="normal-case tracking-normal text-[#8f8474]">
                          (Select all that apply)
                        </span>
                      </p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {JOB_POSITIONS.map((pos) => {
                          const checked = jobPositions.includes(pos);
                          return (
                            <button
                              key={pos}
                              type="button"
                              onClick={() =>
                                toggleSelection(
                                  pos,
                                  jobPositions,
                                  setJobPositions
                                )
                              }
                              aria-pressed={checked}
                              className={`flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                checked
                                  ? 'border-[#d9a854] bg-[#d9a854]/15 text-[#f4efe4] font-medium'
                                  : 'border-[rgba(244,239,228,0.16)] bg-[#181411] text-[#c2b6a3] hover:border-[#d9a854]/60'
                              }`}
                            >
                              <span
                                className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${
                                  checked
                                    ? 'bg-[#d9a854] border-[#d9a854] text-[#181411]'
                                    : 'border-[rgba(244,239,228,0.3)]'
                                }`}
                              >
                                {checked && (
                                  <Check className="size-3 stroke-[3]" />
                                )}
                              </span>
                              <span className="truncate">{pos}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="job-start-date"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Available Starting Date{' '}
                          <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="job-start-date"
                          type="date"
                          min={todayStr}
                          required
                          value={jobStartDate}
                          onChange={(e) => setJobStartDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] tabular-nums focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="job-schedule"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Preferred Schedule
                        </label>
                        <select
                          id="job-schedule"
                          value={jobSchedule}
                          onChange={(e) => setJobSchedule(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] focus:outline-none focus:border-[#d9a854]"
                        >
                          {AVAILABILITY_TYPES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </fieldset>

                  {/* Resume & Cover Letter */}
                  <fieldset className="space-y-4">
                    <legend className="font-display text-sm uppercase tracking-[0.16em] text-[#d9a854] border-b border-[rgba(244,239,228,0.12)] pb-2 w-full">
                      3. Resume &amp; Cover Letter
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="job-resume-link"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Resume / LinkedIn URL (Optional)
                        </label>
                        <input
                          id="job-resume-link"
                          type="url"
                          value={jobResumeLink}
                          onChange={(e) => setJobResumeLink(e.target.value)}
                          placeholder="https://linkedin.com/in/yourname"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>

                      <div>
                        <span className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5">
                          Or Attach Resume File
                        </span>
                        <label className="flex items-center gap-2.5 w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-dashed border-[rgba(244,239,228,0.28)] hover:border-[#d9a854] rounded-md text-[#c2b6a3] cursor-pointer transition-colors">
                          <Upload
                            className="size-4 text-[#d9a854] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">
                            {jobResumeFileName ||
                              'Choose PDF, DOC, or TXT file'}
                          </span>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            onChange={handleResumeFileChange}
                            className="sr-only"
                          />
                        </label>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="job-resume-text"
                        className="flex items-center gap-1.5 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                      >
                        <FileText
                          className="size-3.5 text-[#d9a854]"
                          aria-hidden="true"
                        />
                        <span>
                          Resume (Copy &amp; paste below){' '}
                          <span className="text-[#d9a854]">*</span>
                        </span>
                      </label>
                      <textarea
                        id="job-resume-text"
                        rows={4}
                        value={jobResumeText}
                        onChange={(e) => setJobResumeText(e.target.value)}
                        placeholder="Paste your work experience, restaurants/bars worked at, certifications (e.g., TIPS, ServSafe), or summary..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="job-cover-letter"
                        className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                      >
                        Cover Letter (Optional — Copy &amp; paste below)
                      </label>
                      <textarea
                        id="job-cover-letter"
                        rows={3}
                        value={jobCoverLetter}
                        onChange={(e) => setJobCoverLetter(e.target.value)}
                        placeholder="Tell us why you'd be a great fit for the Tavern on 3 crew..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                      />
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[rgba(244,239,228,0.12)]">
                    <p className="text-xs text-[#8f8474]">
                      Fields marked with{' '}
                      <span className="text-[#d9a854]">*</span> are required.
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] hover:text-[#f4efe4] rounded-md transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingJob}
                        className="px-6 py-2.5 font-display text-xs sm:text-sm uppercase tracking-widest bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
                      >
                        {isSubmittingJob
                          ? 'Sending Application…'
                          : 'Submit Job Application'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </section>
          )}

          {/* Form Panel 2: Entertainment Signup */}
          {activeTab === 'entertainment' && (
            <section role="tabpanel" aria-label="Entertainment Signup Form">
              {entSubmitted ? (
                <div
                  role="status"
                  className="rounded-lg border border-emerald-500/45 bg-emerald-950/45 p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="size-6 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-2xl font-medium text-emerald-100">
                        Entertainment Submission Recorded for{' '}
                        {entSubmitted.groupName}
                      </h3>
                      <p className="mt-1 text-sm sm:text-base text-emerald-100/90">
                        Thank you, {entSubmitted.fullName}. We&apos;ve logged
                        your{' '}
                        <strong>
                          {entSubmitted.types.join(', ')} ({entSubmitted.genre})
                        </strong>{' '}
                        submission at <strong>{entSubmitted.rate}</strong> and
                        will reach out via {entSubmitted.email} or{' '}
                        {entSubmitted.phone}.
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-emerald-100/90">
                    Your inquiry has been emailed to our management team.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEntSubmitted(null);
                        setEntNotes('');
                      }}
                      className="rounded-md border border-[rgba(244,239,228,0.25)] px-5 py-2.5 font-display text-xs sm:text-sm uppercase tracking-[0.14em] text-[#f4efe4] hover:border-[#d9a854] transition-colors cursor-pointer"
                    >
                      Submit Another Performer Inquiry
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] hover:text-[#f4efe4] cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleEntSubmit}
                  noValidate
                  className="space-y-6"
                >
                  {entError && (
                    <div
                      role="alert"
                      className="rounded-md border border-red-400/45 bg-red-950/55 p-3.5 flex items-center gap-2.5 text-sm text-red-200"
                    >
                      <AlertCircle
                        className="size-4 text-red-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{entError}</span>
                    </div>
                  )}

                  {/* Section 1: Contact Information */}
                  <fieldset className="space-y-4">
                    <legend className="font-display text-sm uppercase tracking-[0.16em] text-[#d9a854] border-b border-[rgba(244,239,228,0.12)] pb-2 w-full">
                      1. Contact Information
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ent-first-name"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          First Name <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-first-name"
                          type="text"
                          required
                          value={entFirstName}
                          onChange={(e) => setEntFirstName(e.target.value)}
                          placeholder="Jordan"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ent-last-name"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Last Name <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-last-name"
                          type="text"
                          required
                          value={entLastName}
                          onChange={(e) => setEntLastName(e.target.value)}
                          placeholder="Miller"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ent-email"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Email Address{' '}
                          <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-email"
                          type="email"
                          required
                          value={entEmail}
                          onChange={(e) => setEntEmail(e.target.value)}
                          placeholder="booking@yourband.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="ent-phone"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Phone <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-phone"
                          type="tel"
                          required
                          value={entPhone}
                          onChange={(e) => setEntPhone(e.target.value)}
                          placeholder="(860) 555-0192"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] tabular-nums focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                    </div>
                  </fieldset>

                  {/* Section 2: Entertainment / Group Information */}
                  <fieldset className="space-y-4">
                    <legend className="font-display text-sm uppercase tracking-[0.16em] text-[#d9a854] border-b border-[rgba(244,239,228,0.12)] pb-2 w-full">
                      2. Entertainment / Group Information
                    </legend>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ent-group-name"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Name of Individual / Group
                        </label>
                        <input
                          id="ent-group-name"
                          type="text"
                          value={entGroupName}
                          onChange={(e) => setEntGroupName(e.target.value)}
                          placeholder="e.g., The Cromwell Acoustic Trio"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ent-nights"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Preferred Availability
                        </label>
                        <select
                          id="ent-nights"
                          value={entNights}
                          onChange={(e) => setEntNights(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] focus:outline-none focus:border-[#d9a854]"
                        >
                          {PREFERRED_NIGHTS.map((night) => (
                            <option key={night} value={night}>
                              {night}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <p className="font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-2.5">
                        Type of Entertainment{' '}
                        <span className="text-[#d9a854]">*</span>{' '}
                        <span className="normal-case tracking-normal text-[#8f8474]">
                          (Select all that apply)
                        </span>
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {ENTERTAINMENT_TYPES.map((typeOption) => {
                          const checked = entTypes.includes(typeOption);
                          return (
                            <button
                              key={typeOption}
                              type="button"
                              onClick={() =>
                                toggleSelection(
                                  typeOption,
                                  entTypes,
                                  setEntTypes
                                )
                              }
                              aria-pressed={checked}
                              className={`flex items-center gap-2 rounded-md border px-3 py-2.5 text-left text-sm transition-colors cursor-pointer ${
                                checked
                                  ? 'border-[#d9a854] bg-[#d9a854]/15 text-[#f4efe4] font-medium'
                                  : 'border-[rgba(244,239,228,0.16)] bg-[#181411] text-[#c2b6a3] hover:border-[#d9a854]/60'
                              }`}
                            >
                              <span
                                className={`flex size-4 shrink-0 items-center justify-center rounded-sm border ${
                                  checked
                                    ? 'bg-[#d9a854] border-[#d9a854] text-[#181411]'
                                    : 'border-[rgba(244,239,228,0.3)]'
                                }`}
                              >
                                {checked && (
                                  <Check className="size-3 stroke-[3]" />
                                )}
                              </span>
                              <span className="truncate">{typeOption}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="ent-genre"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Genre of Entertainment{' '}
                          <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-genre"
                          type="text"
                          required
                          value={entGenre}
                          onChange={(e) => setEntGenre(e.target.value)}
                          placeholder="Acoustic Rock, Classic Hits, Country, Top 40..."
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="ent-rate"
                          className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                        >
                          Rate / Pricing{' '}
                          <span className="text-[#d9a854]">*</span>
                        </label>
                        <input
                          id="ent-rate"
                          type="text"
                          required
                          value={entRate}
                          onChange={(e) => setEntRate(e.target.value)}
                          placeholder="e.g., $350 / 3-hour set"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="ent-portfolio"
                        className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                      >
                        Link to Social Media Accounts / Portfolio{' '}
                        <span className="text-[#d9a854]">*</span>
                      </label>
                      <input
                        id="ent-portfolio"
                        type="url"
                        required
                        value={entPortfolioUrl}
                        onChange={(e) => setEntPortfolioUrl(e.target.value)}
                        placeholder="https://instagram.com/youract or YouTube / Spotify link"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ent-notes"
                        className="block font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] mb-1.5"
                      >
                        Setup, Audio &amp; Schedule Notes (Optional)
                      </label>
                      <textarea
                        id="ent-notes"
                        rows={3}
                        value={entNotes}
                        onChange={(e) => setEntNotes(e.target.value)}
                        placeholder="Share equipment requirements, upcoming open Friday dates, or sample setlist details..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#181411] border border-[rgba(244,239,228,0.18)] rounded-md text-[#f4efe4] placeholder:text-[#8f8474] focus:outline-none focus:border-[#d9a854]"
                      />
                    </div>
                  </fieldset>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[rgba(244,239,228,0.12)]">
                    <p className="text-xs text-[#8f8474]">
                      Fields marked with{' '}
                      <span className="text-[#d9a854]">*</span> are required.
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2.5 font-display text-xs uppercase tracking-[0.14em] text-[#c2b6a3] hover:text-[#f4efe4] rounded-md transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={isSubmittingEnt}
                        className="px-6 py-2.5 font-display text-xs sm:text-sm uppercase tracking-widest bg-[#d9a854] hover:bg-[#e5b96b] text-[#181411] font-medium rounded-md transition-colors cursor-pointer"
                      >
                        {isSubmittingEnt
                          ? 'Sending Inquiry…'
                          : 'Submit Entertainment Signup'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </section>
          )}

          {/* Direct Follow-Up Footer Card */}
          <div className="rounded-lg border border-[rgba(244,239,228,0.12)] bg-[#181411]/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="tavern-eyebrow">Questions or In-Person Drop-Off</p>
              <p className="mt-1 text-xs sm:text-sm text-[#c2b6a3]">
                Visit {TAVERN_INFO.street}, {TAVERN_INFO.cityStateZip} or reach
                our management team directly.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href={TAVERN_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(244,239,228,0.18)] bg-[#201a16] px-3.5 py-2 font-display text-xs uppercase tracking-widest text-[#f4efe4] hover:border-[#d9a854] tabular-nums transition-colors"
              >
                <Phone className="size-3.5 text-[#d9a854]" aria-hidden="true" />
                {TAVERN_INFO.phoneDisplay}
              </a>
              <a
                href={TAVERN_INFO.emailHref}
                className="inline-flex items-center gap-1.5 rounded-md border border-[rgba(244,239,228,0.18)] bg-[#201a16] px-3.5 py-2 font-display text-xs uppercase tracking-widest text-[#f4efe4] hover:border-[#d9a854] transition-colors"
              >
                <Mail className="size-3.5 text-[#d9a854]" aria-hidden="true" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
