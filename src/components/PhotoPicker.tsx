"use client";

import { ImagePlus, X } from "lucide-react";
import { useEffect, useId, useState } from "react";

import { cn } from "@/lib/utils";

interface PhotoPickerProps {
  files: File[];
  onChange: (files: File[]) => void;
  max: number;
  label: string;
  error?: string;
  ref?: React.Ref<HTMLDivElement>;
}

export function PhotoPicker({ files, onChange, max, label, error, ref }: PhotoPickerProps) {
  const uid = useId();
  const labelId = `${uid}-label`;
  const errorId = `${uid}-error`;
  const [urls, setUrls] = useState<string[]>([]);

  useEffect(() => {
    const objectUrls = files.map((file) => URL.createObjectURL(file));

    setUrls(objectUrls);

    return () => objectUrls.forEach((url) => URL.revokeObjectURL(url));
  }, [files]);

  const addTile = (className: string, children: React.ReactNode) => (
    <label
      className={cn(
        "relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-2 rounded-md bg-muted text-muted-foreground transition-colors hover:text-foreground has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-ring has-[input:focus-visible]:ring-offset-2",
        className,
      )}
    >
      <input
        type="file"
        accept="image/*"
        multiple={max > 1}
        className="sr-only"
        onChange={(e) => {
          if (e.target.files?.length) onChange([...files, ...e.target.files]);
          e.target.value = "";
        }}
      />
      {children}
    </label>
  );

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="group"
      aria-labelledby={labelId}
      aria-describedby={error ? errorId : undefined}
      className="focus:outline-none"
    >
      <p id={labelId} className="mb-2 text-sm font-semibold text-foreground">
        {label}
      </p>
      {files.length === 0 ? (
        addTile(
          "w-full",
          <>
            <ImagePlus className="h-6 w-6" />
            <span className="text-base font-semibold">
              {max > 1 ? "Añadir fotos" : "Añadir foto"}
            </span>
            {max > 1 && <span className="text-sm">Hasta {max}</span>}
          </>,
        )
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {files.map((file, i) => (
            <div
              key={i}
              className={i === 0 ? "relative col-span-2 aspect-[4/3]" : "relative aspect-[4/3]"}
            >
              <img
                src={urls[i]}
                alt=""
                className="h-full w-full rounded-md bg-muted object-cover"
              />
              <button
                type="button"
                aria-label={`Quitar ${file.name}`}
                onClick={() => onChange(files.filter((_, j) => j !== i))}
                className="absolute right-2 top-2 rounded-md bg-white/90 p-1.5 text-foreground transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ))}
          {files.length < max &&
            addTile(
              "",
              <>
                <ImagePlus className="h-5 w-5" />
                <span className="text-sm">Añadir</span>
              </>,
            )}
        </div>
      )}
      {error && (
        <p id={errorId} className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
