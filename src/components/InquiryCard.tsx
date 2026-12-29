import { Check, Clipboard, Phone, RotateCcw } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  INQUIRY_REQUIREMENTS,
  InquiryRequirement,
  PaperSizeOption,
  STUDIO,
} from '../data/studioData';

interface SavedInquiry {
  refCode: string;
  createdAt: string;
  requirement: InquiryRequirement;
  paperSize: PaperSizeOption;
  sets: string;
  name: string;
  phone: string;
  notes: string;
}

interface InquiryCardProps {
  selectedRequirement: InquiryRequirement;
  onRequirementChange: (req: InquiryRequirement) => void;
}

const PAPER_SIZES: PaperSizeOption[] = ['A0', 'A1', 'A2', 'A3', 'Mixed Set', 'Consultation'];
const STORAGE_KEY = 'cadd_copy_last_inquiry_v1';

function buildRefCode(size: PaperSizeOption): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const tag = size === 'Consultation' ? 'INT' : size === 'Mixed Set' ? 'MIX' : size;
  return `TCC-${tag}-${hh}${mm}`;
}

export function InquiryCard({ selectedRequirement, onRequirementChange }: InquiryCardProps) {
  const [paperSize, setPaperSize] = useState<PaperSizeOption>('A1');
  const [sets, setSets] = useState<string>('1');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [summary, setSummary] = useState<SavedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync appropriate default paper format when requirement changes externally
  useEffect(() => {
    if (selectedRequirement === 'Interior Design Consultation') {
      setPaperSize('Consultation');
    } else if (paperSize === 'Consultation') {
      setPaperSize('A1');
    }
  }, [selectedRequirement, paperSize]);

  // Restore last previewed inquiry from localStorage if user returns during session
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry;
        if (parsed && parsed.refCode && parsed.name && parsed.phone) {
          setName(parsed.name);
          setPhone(parsed.phone);
          setPaperSize(parsed.paperSize);
          setSets(parsed.sets || '1');
          setNotes(parsed.notes || '');
        }
      }
    } catch {
      // Ignore storage errors silently
    }
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your name so the studio can address your print sheet.');
      return;
    }

    if (cleanedPhone.length < 8) {
      setError('Please enter a valid phone number (at least 8 digits).');
      return;
    }

    setError('');
    const record: SavedInquiry = {
      refCode: buildRefCode(paperSize),
      createdAt: new Date().toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
      requirement: selectedRequirement,
      paperSize,
      sets: paperSize === 'Consultation' ? '—' : sets.trim() || '1',
      name: trimmedName,
      phone: phone.trim(),
      notes: notes.trim(),
    };

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore quota errors
    }

    setSummary(record);
    setCopied(false);
  }

  function formatSummaryText(item: SavedInquiry): string {
    const lines = [
      `The Cadd Copy — Inquiry Summary (${item.refCode})`,
      `Requirement: ${item.requirement}`,
      item.paperSize === 'Consultation'
        ? `Type: Interior Design Consultation`
        : `Format & Quantity: ${item.paperSize} (${item.sets} ${item.sets === '1' ? 'set' : 'sets'})`,
      `Name: ${item.name}`,
      `Phone: ${item.phone}`,
    ];
    if (item.notes) {
      lines.push(`Paper Size / Notes: ${item.notes}`);
    }
    lines.push(`Studio Line: ${STUDIO.phoneDisplay} (${STUDIO.addressShort})`);
    return lines.join('\n');
  }

  async function handleCopy() {
    if (!summary) return;
    try {
      await navigator.clipboard.writeText(formatSummaryText(summary));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      id="inquiry"
      className="draft-corner flex h-full flex-col justify-between border border-[#2C3B52] bg-[#10151F] p-5 sm:p-7 rounded-[2px]"
    >
      <div>
        <div className="flex items-start justify-between gap-4 border-b border-[#1E293B] pb-4">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-[-0.015em] text-[#F8FAFC]">
              Print &amp; Project Inquiry Sheet
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
              Generate a ready-to-share drawing spec summary or call directly for same-day rates.
            </p>
          </div>
          <span className="font-mono text-[11px] text-[#38BDF8] tabular-nums whitespace-nowrap shrink-0 pt-0.5">
            {summary ? summary.refCode : 'Quick Spec'}
          </span>
        </div>

        {summary ? (
          <div className="mt-5 space-y-5">
            <div className="border border-[#38BDF8]/40 bg-[#0B0E14] p-4 rounded-[2px]">
              <div className="flex items-center justify-between gap-3 border-b border-[#1E293B] pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Inquiry Summary Ready
                </span>
                <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                  {summary.createdAt}
                </span>
              </div>

              <dl className="mt-3 divide-y divide-[#1E293B]/70 text-xs">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2">
                  <dt className="text-[#94A3B8]">Requirement</dt>
                  <dd className="font-medium text-[#F8FAFC] sm:text-right">{summary.requirement}</dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2">
                  <dt className="text-[#94A3B8]">Sheet Format</dt>
                  <dd className="font-mono text-[#F8FAFC] tabular-nums sm:text-right">
                    {summary.paperSize === 'Consultation'
                      ? 'Project Consultation'
                      : `${summary.paperSize} · ${summary.sets} ${summary.sets === '1' ? 'set' : 'sets'}`}
                  </dd>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2">
                  <dt className="text-[#94A3B8]">Client Contact</dt>
                  <dd className="font-medium text-[#F8FAFC] sm:text-right">
                    {summary.name} · <span className="font-mono tabular-nums">{summary.phone}</span>
                  </dd>
                </div>
                {summary.notes && (
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-1 py-2">
                    <dt className="text-[#94A3B8] shrink-0">Notes</dt>
                    <dd className="text-[#CBD5E1] sm:text-right">{summary.notes}</dd>
                  </div>
                )}
              </dl>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={STUDIO.phoneHref}
                className="inline-flex items-center justify-center gap-2 bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#0B0E14] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:bg-[#7DD3FC]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-mono tabular-nums">Call {STUDIO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 border border-[#2C3B52] bg-[#141B27] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] rounded-[2px] whitespace-nowrap transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    Summary Copied
                  </>
                ) : (
                  <>
                    <Clipboard className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy Summary
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between border-t border-[#1E293B] pt-3">
              <p className="text-[11px] text-[#94A3B8]">
                Quote reference saved in this browser for quick studio follow-up.
              </p>
              <button
                type="button"
                onClick={() => setSummary(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] whitespace-nowrap shrink-0 transition-colors duration-150"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Edit Details
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="inquiry-requirement"
                className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
              >
                Requirement
              </label>
              <select
                id="inquiry-requirement"
                value={selectedRequirement}
                onChange={(e) => onRequirementChange(e.target.value as InquiryRequirement)}
                className="w-full h-10 border border-[#2C3B52] bg-[#0B0E14] px-3 text-sm text-[#F8FAFC] rounded-[2px] transition-colors duration-150 focus:border-[#38BDF8] focus:outline-none"
              >
                {INQUIRY_REQUIREMENTS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
              <div className={paperSize === 'Consultation' ? 'sm:col-span-12' : 'sm:col-span-8'}>
                <span className="block text-xs font-medium text-[#CBD5E1] mb-1.5">
                  Paper Size / Scope
                </span>
                <div
                  role="group"
                  aria-label="Select paper size or scope"
                  className="grid grid-cols-3 gap-1.5"
                >
                  {PAPER_SIZES.map((size) => {
                    const active = paperSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setPaperSize(size)}
                        className={`h-9 border text-xs font-mono tabular-nums rounded-[2px] whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8] ${
                          active
                            ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-[#38BDF8] font-medium'
                            : 'border-[#1E293B] bg-[#0B0E14] text-[#94A3B8] hover:border-[#2C3B52] hover:text-[#F8FAFC]'
                        }`}
                      >
                        {size === 'Consultation' ? 'Design' : size === 'Mixed Set' ? 'Mixed' : size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {paperSize !== 'Consultation' && (
                <div className="sm:col-span-4">
                  <label
                    htmlFor="inquiry-sets"
                    className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                  >
                    Copies / Sets
                  </label>
                  <input
                    id="inquiry-sets"
                    type="number"
                    min={1}
                    max={999}
                    value={sets}
                    onChange={(e) => setSets(e.target.value)}
                    className="w-full h-10 sm:h-[78px] border border-[#2C3B52] bg-[#0B0E14] px-3 text-center font-mono text-lg font-medium text-[#F8FAFC] tabular-nums rounded-[2px] transition-colors duration-150 focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="inquiry-name"
                  className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="inquiry-name"
                  type="text"
                  required
                  placeholder="Architect / Client name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full h-10 border border-[#2C3B52] bg-[#0B0E14] px-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] rounded-[2px] transition-colors duration-150 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="inquiry-phone"
                  className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="inquiry-phone"
                  type="tel"
                  required
                  placeholder="e.g. 98400 00000"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full h-10 border border-[#2C3B52] bg-[#0B0E14] px-3 font-mono text-sm text-[#F8FAFC] placeholder:font-sans placeholder:text-[#64748B] tabular-nums rounded-[2px] transition-colors duration-150 focus:border-[#38BDF8] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="inquiry-notes"
                className="block text-xs font-medium text-[#CBD5E1] mb-1.5"
              >
                Paper Size / Project Notes
              </label>
              <textarea
                id="inquiry-notes"
                rows={2}
                placeholder="Sheet count, black & white vs color plotting, binding, or pickup time"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-[#2C3B52] bg-[#0B0E14] px-3 py-2 text-sm text-[#F8FAFC] placeholder:text-[#64748B] rounded-[2px] resize-none transition-colors duration-150 focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#EAB308]">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full h-11 bg-[#F8FAFC] text-[#0B0E14] text-sm font-semibold rounded-[2px] transition-colors duration-150 hover:bg-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#10151F]"
            >
              Generate Print Summary
            </button>
          </form>
        )}
      </div>

      {!summary && (
        <div className="mt-4 flex items-center justify-between gap-4 border-t border-[#1E293B] pt-3 text-[11px] text-[#94A3B8]">
          <span>Prefer to call the counter directly?</span>
          <a
            href={STUDIO.phoneHref}
            className="font-mono font-medium text-[#38BDF8] tabular-nums hover:text-[#7DD3FC] whitespace-nowrap"
          >
            {STUDIO.phoneDisplay}
          </a>
        </div>
      )}
    </div>
  );
}
