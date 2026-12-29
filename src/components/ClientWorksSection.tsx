import { ImagePlus, Trash2, Upload } from 'lucide-react';
import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { CLIENT_WORK_SLOTS, PhotoSlotSpec } from '../data/studioData';

interface UploadedPhoto {
  url: string;
  fileName: string;
}

const STORAGE_PREFIX = 'cadd_copy_work_slot_';

function WorkFrame({
  slot,
  photo,
  onUpload,
  onRemove,
}: {
  slot: PhotoSlotSpec;
  photo: UploadedPhoto | undefined;
  onUpload: (slotId: string, file: File) => void;
  onRemove: (slotId: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onUpload(slot.id, file);
    }
    e.target.value = '';
  }

  return (
    <figure className={`flex flex-col ${slot.spanClass}`}>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
        aria-label={`Upload photo for ${slot.label}`}
      />

      {photo ? (
        <div
          className={`group relative w-full overflow-hidden border border-[#2C3B52] bg-[#10151F] rounded-[2px] ${slot.aspectClass}`}
        >
          <img
            src={photo.url}
            alt={slot.label}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0E14]/80 via-transparent to-transparent" />
          <div className="absolute right-3 top-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex h-8 items-center gap-1.5 border border-[#2C3B52] bg-[#0B0E14]/90 px-2.5 text-[11px] font-medium text-[#F8FAFC] rounded-[2px] transition-colors duration-150 hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <Upload className="h-3 w-3" aria-hidden="true" />
              Replace
            </button>
            <button
              type="button"
              onClick={() => onRemove(slot.id)}
              aria-label={`Remove photo from ${slot.label}`}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#2C3B52] bg-[#0B0E14]/90 text-[#F8FAFC] rounded-[2px] transition-colors duration-150 hover:border-[#EAB308] hover:text-[#EAB308]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold text-[#F8FAFC]">{slot.label}</span>
            <span className="font-mono text-[10px] text-[#CBD5E1] truncate max-w-[160px]">
              {photo.fileName}
            </span>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`draft-corner group relative flex w-full flex-col items-center justify-center border border-dashed border-[#2C3B52] bg-[#10151F]/80 cad-grid-fine p-6 text-center rounded-[2px] transition-colors duration-150 hover:border-[#38BDF8]/70 hover:bg-[#10151F] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8] ${slot.aspectClass}`}
        >
          {/* Subtle architectural frame reference lines */}
          <span
            className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] text-[#64748B]"
            aria-hidden="true"
          >
            {slot.slotCode}
          </span>
          <span
            className="pointer-events-none absolute top-3 right-3 font-mono text-[10px] text-[#64748B] tabular-nums"
            aria-hidden="true"
          >
            {slot.recommendedRatio}
          </span>

          <div className="flex h-10 w-10 items-center justify-center border border-[#2C3B52] bg-[#0B0E14] text-[#38BDF8] rounded-[2px] transition-colors duration-150 group-hover:border-[#38BDF8]">
            <ImagePlus className="h-4 w-4" aria-hidden="true" />
          </div>

          <span className="mt-3.5 font-display text-sm font-semibold text-[#F8FAFC]">
            {slot.label}
          </span>
          <span className="mt-1 max-w-xs text-xs leading-relaxed text-[#94A3B8]">
            {slot.caption}
          </span>
          <span className="mt-3 font-mono text-[11px] font-medium text-[#38BDF8] transition-colors duration-150 group-hover:text-[#7DD3FC]">
            Select Studio Photo
          </span>
        </button>
      )}

      <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 border-b border-[#1E293B] pb-2">
        <span className="text-xs font-medium text-[#CBD5E1]">{slot.label}</span>
        <span className="font-mono text-[11px] text-[#64748B]">
          {photo ? 'Uploaded photo preview' : 'Upload-ready slot'}
        </span>
      </figcaption>
    </figure>
  );
}

export function ClientWorksSection() {
  const [photos, setPhotos] = useState<Record<string, UploadedPhoto>>({});
  const [notice, setNotice] = useState<string>('');
  const objectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    const loaded: Record<string, UploadedPhoto> = {};
    CLIENT_WORK_SLOTS.forEach((slot) => {
      try {
        const raw = window.localStorage.getItem(`${STORAGE_PREFIX}${slot.id}`);
        if (raw) {
          const parsed = JSON.parse(raw) as UploadedPhoto;
          if (parsed && parsed.url) {
            loaded[slot.id] = parsed;
          }
        }
      } catch {
        // Ignore storage read errors
      }
    });
    setPhotos(loaded);

    return () => {
      objectUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    };
  }, []);

  function handleUpload(slotId: string, file: File) {
    setNotice('');
    // Store smaller images persistently in localStorage; use object URL for large photos
    if (file.size <= 1.2 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          const entry: UploadedPhoto = { url: reader.result, fileName: file.name };
          setPhotos((prev) => ({ ...prev, [slotId]: entry }));
          try {
            window.localStorage.setItem(`${STORAGE_PREFIX}${slotId}`, JSON.stringify(entry));
          } catch {
            setNotice(
              'Preview loaded for this session. Browser storage is full, so please replace or clear a slot to save permanently.'
            );
          }
        }
      };
      reader.readAsDataURL(file);
    } else {
      const url = URL.createObjectURL(file);
      objectUrlsRef.current.push(url);
      setPhotos((prev) => ({ ...prev, [slotId]: { url, fileName: file.name } }));
      setNotice(
        'Large photo loaded for live preview in this session. For permanent browser saving, use images under 1.2 MB.'
      );
    }
  }

  function handleRemove(slotId: string) {
    setPhotos((prev) => {
      const next = { ...prev };
      delete next[slotId];
      return next;
    });
    try {
      window.localStorage.removeItem(`${STORAGE_PREFIX}${slotId}`);
    } catch {
      // Ignore removal errors
    }
  }

  const filledCount = Object.keys(photos).length;

  return (
    <section
      id="client-works"
      aria-labelledby="client-works-heading"
      className="border-t border-[#1E293B] bg-[#0B0E14]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#1E293B] pb-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#38BDF8] tracking-wide">
              Verified Studio Archive
            </p>
            <h2
              id="client-works-heading"
              className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#F8FAFC]"
            >
              Client Works
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-1.5">
            <span className="font-mono text-xs text-[#CBD5E1] tabular-nums">
              {filledCount} of {CLIENT_WORK_SLOTS.length} real photos added
            </span>
            <p className="max-w-sm text-xs leading-relaxed text-[#94A3B8] md:text-right">
              Reserved exclusively for original studio photography — no stock imagery or placeholder
              project names. Click any frame to preview real photos.
            </p>
          </div>
        </div>

        {notice && (
          <p
            role="status"
            className="mt-6 border border-[#EAB308]/40 bg-[#EAB308]/10 px-4 py-2.5 text-xs text-[#FDE68A] rounded-[2px]"
          >
            {notice}
          </p>
        )}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {CLIENT_WORK_SLOTS.map((slot) => (
            <WorkFrame
              key={slot.id}
              slot={slot}
              photo={photos[slot.id]}
              onUpload={handleUpload}
              onRemove={handleRemove}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
