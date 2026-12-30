import { cn } from "@/lib/utils";

export function Thumb({ src, className }: { src?: string; className?: string }) {
  return (
    <div className={cn("shrink-0 overflow-hidden rounded-md bg-muted", className)}>
      {src && (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.hidden = true;
          }}
        />
      )}
    </div>
  );
}
