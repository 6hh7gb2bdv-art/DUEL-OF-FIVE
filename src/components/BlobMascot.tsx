import type { CSSProperties } from "react";

interface BlobMascotProps {
  color: string;
  size?: "small" | "medium" | "large";
}

export default function BlobMascot({ color, size = "medium" }: BlobMascotProps) {
  return (
    <span
      aria-hidden="true"
      className={`blob-mascot blob-mascot--${size}`}
      style={{ "--blob-color": color } as CSSProperties}
    >
      <span className="blob-eye blob-eye-left" />
      <span className="blob-eye blob-eye-right" />
      <span className="blob-gloss" />
    </span>
  );
}
