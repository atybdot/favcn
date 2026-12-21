import { X } from "lucide-react";

export function SourcePreview({
  url,
  onClear,
  onPick,
}: {
  url: string;
  onClear: () => void;
  onPick?: () => void;
}) {
  const large = (
    <img
      src={url}
      alt="Selected icon"
      className="size-24 rounded-md border border-border checkerboard object-cover"
    />
  );

  return (
    <div className="relative flex items-end justify-center gap-4 py-2">
      {onPick ? (
        <button type="button" onClick={onPick} aria-label="Change image" className="cursor-pointer">
          {large}
        </button>
      ) : (
        large
      )}
      <img
        src={url}
        alt=""
        className="size-8 rounded-sm border border-border checkerboard object-cover"
      />
      <img
        src={url}
        alt=""
        className="size-4 rounded-sm border border-border checkerboard object-cover"
      />
      <button
        type="button"
        onClick={onClear}
        aria-label="Remove image"
        className="absolute -right-2 -top-2 rounded-full border border-border bg-background p-1 text-muted-foreground transition-colors hover:text-foreground"
      >
        <X size={14} />
      </button>
    </div>
  );
}
