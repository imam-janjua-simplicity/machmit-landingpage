"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";

/** Reihenfolge wie STORIES: Geschichte 1 → Mode, 2 → IT, 3 → Logistik */
const STORY_VIDEO_SRC = [
  "/YT_Mach-mit-Messe_Fashionmanagement.mp4",
  "/YT_Mach-mit-Messe_IT.mp4",
  "/YT_Mach-mit-Messe_Logistik.mp4",
] as const;

const PATH_OPTIONS = [
  "Duales Studium - Fashionmanagement",
  "Ausbildung - IT",
  "Ausbildung - Logistik",
] as const;

/** Erwartete Zuordnung: Geschichte 1 → Mode, 2 → IT, 3 → Logistik */
const CORRECT_PATHS: readonly string[] = [
  PATH_OPTIONS[0],
  PATH_OPTIONS[1],
  PATH_OPTIONS[2],
];

const STORIES = [
  { id: "one", label: "Geschichte 1" },
  { id: "two", label: "Geschichte 2" },
  { id: "three", label: "Geschichte 3" },
] as const;

type PathValue = (typeof PATH_OPTIONS)[number] | "";

function ChevronDownIcon(props: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={props.className}
    >
      <path d="M5 8l5 5 5-5" />
    </svg>
  );
}

function PlayIcon(props: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 48"
      fill="currentColor"
      className={props.className}
    >
      <circle cx="24" cy="24" r="22" fill="rgba(0,0,0,0.45)" />
      <path
        d="M20 16v16l12-8-12-8z"
        fill="#fff"
        transform="translate(2 0)"
      />
    </svg>
  );
}

function StoryVideo({ storyLabel, src }: { storyLabel: string; src: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [showPlayOverlay, setShowPlayOverlay] = useState(true);

  const handleVideoClick = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
    } else {
      el.pause();
    }
  };

  return (
    <div className="relative w-full overflow-hidden rounded-2xl bg-slate-200 shadow-sm ring-1 ring-slate-900/5">
      <div className="relative aspect-9/16 w-full">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={src}
          playsInline
          muted
          loop
          onPlay={() => setShowPlayOverlay(false)}
          onPause={() => setShowPlayOverlay(true)}
        />
        <button
          type="button"
          onClick={handleVideoClick}
          className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          aria-label={showPlayOverlay ? "Video abspielen" : "Video pausieren"}
        >
          {showPlayOverlay && (
            <PlayIcon className="h-16 w-16 drop-shadow-md sm:h-20 sm:w-20" />
          )}
        </button>
        <div className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-brand px-3 py-1 text-xs font-semibold tracking-wide text-white uppercase">
          {storyLabel}
        </div>
      </div>
    </div>
  );
}

function VoucherCalendarIcon(props: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={props.className}
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M8 3v4M16 3v4M3 11h18" />
    </svg>
  );
}

function VoucherLocationIcon(props: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className={props.className}
    >
      <path d="M12 21s7-4.35 7-10a7 7 0 10-14 0c0 5.65 7 10 7 10z" />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  );
}

function VoucherInstagramIcon(props: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className={props.className}>
      <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.4.4.6.2 1 .5 1.4 1 .4.4.7.8.9 1.4.2.5.3 1.2.4 2.4.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.4-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.5.2-1.2.3-2.4.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.4-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.5-.3-1.2-.4-2.4-.1-1.3-.1-1.7-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.4.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.5-.2 1.2-.3 2.4-.4 1.3-.1 1.7-.1 4.9-.1zm0 1.8c-3.1 0-3.5 0-4.7.1-1 .1-1.5.2-1.9.3-.4.1-.7.3-1 .6-.3.3-.5.6-.6 1-.1.4-.2.9-.3 1.9-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1 .2 1.5.3 1.9.1.4.3.7.6 1 .3.3.6.5 1 .6.4.1.9.2 1.9.3 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1-.1 1.5-.2 1.9-.3.4-.1.7-.3 1-.6.3-.3.5-.6.6-1 .1-.4.2-.9.3-1.9.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1-.2-1.5-.3-1.9-.1-.4-.3-.7-.6-1-.3-.3-.6-.5-1-.6-.4-.1-.9-.2-1.9-.3-1.2-.1-1.6-.1-4.7-.1z" />
      <path d="M12 6.5A5.5 5.5 0 1012 17.5 5.5 5.5 0 0012 6.5zm0 9a3.5 3.5 0 110-7 3.5 3.5 0 010 7zm5.5-9.8a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6z" />
    </svg>
  );
}

function VoucherView({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-start overflow-y-auto bg-[#F8F9FB] p-4 font-sans sm:justify-center sm:p-6 print:static print:overflow-visible print:bg-white print:p-0">
      <div className="print:hidden mb-4 flex w-full max-w-md justify-end">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow ring-1 ring-slate-200 hover:bg-slate-50"
        >
          Schließen
        </button>
      </div>

      <div
        id="voucher-print-root"
        className="w-full max-w-md rounded-2xl bg-white p-6 font-sans shadow-lg ring-1 ring-slate-900/5 sm:p-8 print:max-w-none print:rounded-none print:shadow-none print:ring-0"
      >
        <div className="mb-6 text-left print:mb-8">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-2xl font-medium tracking-tight text-slate-900 sm:text-3xl">
            Stark gemacht!
          </h2>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-600 sm:text-base">
            Alles korrekt zugeordnet. Zeit für eine kleine Belohnung.
          </p>
        </div>

        <div className="border-t border-slate-100 pt-6">
          <p className="text-left text-xl font-medium tracking-tight text-slate-900 sm:text-2xl">
            Dein Gutschein für ein gratis Eis
          </p>

          <ul className="mt-6 space-y-4 text-left text-xs font-semibold tracking-wide text-slate-500 uppercase sm:text-sm">
            <li className="flex items-center gap-3">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center text-slate-400"
                aria-hidden
              >
                <VoucherCalendarIcon className="h-5 w-5" />
              </span>
              <span className="leading-none">Nur heute gültig</span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center text-slate-400"
                aria-hidden
              >
                <VoucherLocationIcon className="h-5 w-5" />
              </span>
              <span className="leading-none">Einlösbar an der Simplicity Eistheke</span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center text-slate-400"
                aria-hidden
              >
                <VoucherInstagramIcon className="h-5 w-5" />
              </span>
              <a
                href="https://www.instagram.com/insidesimplicity/"
                target="_blank"
                rel="noopener noreferrer"
                className="leading-none text-slate-500 underline-offset-2 hover:text-slate-700 hover:underline"
              >
                Instagram: @insidesimplicity
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const baseId = useId();
  const [selections, setSelections] = useState<[PathValue, PathValue, PathValue]>(
    ["", "", ""],
  );
  const [showVoucher, setShowVoucher] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const setStoryPath = (index: 0 | 1 | 2, value: PathValue) => {
    setSelections((prev) => {
      const next = [...prev] as [PathValue, PathValue, PathValue];
      next[index] = value;
      return next;
    });
    setFeedback(null);
  };

  const handleCheck = () => {
    const incomplete = selections.some((s) => s === "");
    if (incomplete) {
      setFeedback("Bitte für jede Geschichte einen Berufsweg wählen.");
      return;
    }
    const allMatch = selections.every((s, i) => s === CORRECT_PATHS[i]);
    if (!allMatch) {
      setFeedback("Noch nicht ganz richtig — schau dir die Stories noch einmal an.");
      return;
    }
    setShowVoucher(true);
    setFeedback(null);
  };

  return (
    <div className="min-h-dvh bg-white pb-10 font-sans text-slate-900 scheme-light">
      <header className="border-b border-slate-100 bg-white px-2 py-5 sm:px-3">
        <div className="flex justify-center">
          <Image
            src="/logo.png"
            alt="simplicity.ag"
            width={260}
            height={62}
            className="h-10 w-auto max-w-[min(100%,260px)] object-contain [image-rendering:crisp-edges] sm:h-12"
            priority
          />
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 pt-8 pb-4">
        <p className="text-center text-[11px] font-medium tracking-[0.2em] text-slate-400 uppercase">
          Deine Karriere
        </p>
        <h1 className="mt-2 text-center text-3xl font-medium tracking-tight text-brand sm:text-4xl">
          Go for the better
        </h1>
        <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-slate-600 sm:text-base">
          Finde den Beruf, der wirklich zu dir passt. Drei Jobs. Drei Wege. Ein
          Match. Schau dir die Videos an, tauche in den Arbeitsalltag ein und
          ordne die Berufe richtig zu.
        </p>

        <div className="mt-10 space-y-10">
          {STORIES.map((story, index) => {
            const selectId = `${baseId}-path-${story.id}`;
            return (
              <section key={story.id} className="space-y-3">
                <StoryVideo
                  storyLabel={story.label}
                  src={STORY_VIDEO_SRC[index]}
                />
                <div>
                  <label
                    htmlFor={selectId}
                    className="mb-1.5 block text-[11px] font-medium tracking-[0.18em] text-slate-400 uppercase"
                  >
                    Berufsweg wählen
                  </label>
                  <div className="relative">
                    <select
                      id={selectId}
                      value={selections[index]}
                      onChange={(e) =>
                        setStoryPath(
                          index as 0 | 1 | 2,
                          e.target.value as PathValue,
                        )
                      }
                      className="w-full appearance-none rounded-xl border border-slate-200 bg-brand/10 py-3.5 pr-11 pl-4 text-sm font-medium text-slate-800 shadow-inner outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/25"
                    >
                      <option value="">Berufsweg wählen…</option>
                      {PATH_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 text-slate-500" />
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {feedback && (
          <p
            className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-center text-sm text-amber-900 ring-1 ring-amber-200"
            role="status"
          >
            {feedback}
          </p>
        )}

        <button
          type="button"
          onClick={handleCheck}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-4 text-base font-semibold text-white shadow-md transition hover:bg-brand-hover active:scale-[0.99]"
        >
          Ergebnis prüfen
          <span aria-hidden>→</span>
        </button>
      </main>

      {showVoucher && <VoucherView onClose={() => setShowVoucher(false)} />}
    </div>
  );
}
