import { useRef } from "react";

export function CertificateImage({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        aria-label={`${title} rasmini kattalashtirish`}
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950 transition-colors hover:border-green-400 focus-visible:outline-green-400"
      >
        <img src={src} alt={title} loading="lazy" className="aspect-[4/3] w-full object-contain" />
        <span className="absolute right-2 bottom-2 rounded-full bg-black/80 p-2 text-white transition-colors group-hover:text-green-400">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6M7 10h6m-3-3v6" />
          </svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        className="fixed inset-0 m-auto w-fit max-h-none max-w-none overflow-visible bg-transparent p-0 pt-14 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <button
          type="button"
          aria-label="Yopish"
          onClick={() => dialog.current?.close()}
          className="fixed top-4 right-4 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/20 bg-neutral-900 text-white hover:text-green-400 focus-visible:outline-green-400 focus-visible:outline-offset-[-3px]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <img src={src} alt={title} loading="lazy" className="block h-auto w-auto max-h-[calc(100dvh-5rem)] max-w-[min(92vw,72rem)]" />
      </dialog>
    </>
  );
}
