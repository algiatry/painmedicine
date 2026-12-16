"use client";

import Link from "next/link";
import { useId, useRef, useState, type ReactNode } from "react";

// The destination is a usable fallback before hydration, without scripts and in new tabs.
export default function DialogLink({
  href,
  title,
  label,
  children,
  className,
}: {
  href: string;
  title: string;
  label: ReactNode;
  children: ReactNode;
  className: string;
}) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Link
        href={href}
        prefetch={false}
        aria-haspopup="dialog"
        className={className}
        onNavigate={(event) => {
          event.preventDefault();
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {label}
      </Link>
      <dialog
        ref={dialog}
        aria-labelledby={id}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target instanceof Element && event.target.closest("a")) dialog.current?.close();
        }}
        className="m-auto max-h-[90dvh] w-[94vw] max-w-2xl overscroll-contain rounded-xl bg-surface text-body backdrop:bg-slate-950/70"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3 sm:px-6">
          <h2 id={id} className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {title}
          </h2>
          <button
            className="min-h-11 shrink-0 px-1 font-semibold text-brand-strong hover:underline"
            onClick={() => dialog.current?.close()}
          >
            Close ×
          </button>
        </div>
        {open && <div className="p-4 sm:p-6">{children}</div>}
      </dialog>
    </>
  );
}
