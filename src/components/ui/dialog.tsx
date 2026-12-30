"use client";

import { X } from "lucide-react";
import { useId, useLayoutEffect, useRef } from "react";

import { cn } from "@/lib/utils";

interface DialogProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function Dialog({ title, onClose, children, footer }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useLayoutEffect(() => {
    const dialog = ref.current!;

    dialog.showModal();
    dialog.querySelector("h2")?.focus();

    // close() devuelve el foco a la fila que lo abrió
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      // StrictMode remonta el efecto: ignora el "close" si ya se ha reabierto
      onClose={() => {
        if (!ref.current?.open) onClose();
      }}
      aria-labelledby={titleId}
      className={cn(
        "m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-hidden bg-card p-0 text-foreground",
        "open:flex",
        "md:m-auto md:h-fit md:max-h-[90dvh] md:w-full md:max-w-4xl md:rounded-lg",
        "backdrop:bg-black/50",
      )}
    >
      <div className="flex items-center justify-between gap-4 border-b border-border px-4 py-3 sm:px-6">
        <h2
          id={titleId}
          tabIndex={-1}
          className="min-w-0 text-2xl font-extrabold text-foreground [overflow-wrap:anywhere] focus:outline-none"
        >
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="-mr-3 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
      {footer}
    </dialog>
  );
}
