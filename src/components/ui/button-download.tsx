"use client";

import { CheckCircle, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DownloadButtonProps {
  downloadStatus: "idle" | "downloading" | "downloaded";
  progress: number | null;
  onClick: () => void;
  className?: string;
}

export default function DownloadButton({
  downloadStatus,
  progress,
  onClick,
  className,
}: DownloadButtonProps) {
  const isDownloading = downloadStatus === "downloading";

  return (
    <Button
      type="button"
      onClick={onClick}
      aria-disabled={downloadStatus !== "idle"}
      className={cn(
        "relative h-11 w-29 select-none gap-2 overflow-hidden rounded-xl px-2 text-xs sm:w-40 sm:px-4 sm:text-sm",
        isDownloading && "bg-foreground/85 hover:bg-foreground/85",
        className,
      )}
    >
      <span className="relative z-10 flex items-center gap-2">
        {downloadStatus === "idle" && (
          <>
            <Download className="size-4" aria-hidden="true" />
            Download CV
          </>
        )}
        {isDownloading && (
          <>
            <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden="true" />
            {progress === null ? "Downloading…" : `${progress}%`}
          </>
        )}
        {downloadStatus === "downloaded" && (
          <>
            <CheckCircle className="size-4" aria-hidden="true" />
            Downloaded
          </>
        )}
      </span>
      {isDownloading && progress !== null && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-foreground motion-safe:transition-[width] motion-safe:duration-200"
          style={{ width: `${progress}%` }}
        />
      )}
    </Button>
  );
}
