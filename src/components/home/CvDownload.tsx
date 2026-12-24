"use client";

import { useEffect, useState } from "react";
import DownloadButton from "@/components/ui/button-download";

const CV_FILENAME = "Muhammed_Rashid_CV.pdf";

export function CvDownload() {
  const [status, setStatus] = useState<"idle" | "downloading" | "downloaded">("idle");
  const [progress, setProgress] = useState<number | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (status !== "downloaded") return;

    const timeout = window.setTimeout(() => setStatus("idle"), 1800);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function downloadCv() {
    if (status !== "idle") return;

    setProgress(null);
    setHasError(false);
    setStatus("downloading");

    try {
      const response = await fetch(`/${CV_FILENAME}`);
      if (!response.ok) throw new Error("CV request failed");

      const totalBytes = Number(response.headers.get("Content-Length"));
      let body = response.body;

      if (body && totalBytes > 0) {
        let receivedBytes = 0;
        body = body.pipeThrough(
          new TransformStream<Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>>({
            transform(chunk, controller) {
              receivedBytes += chunk.byteLength;
              setProgress(Math.min(99, Math.floor((receivedBytes / totalBytes) * 100)));
              controller.enqueue(chunk);
            },
          }),
        );
      }

      const pdf = await new Response(body, {
        headers: { "Content-Type": "application/pdf" },
      }).blob();
      if (pdf.size === 0) throw new Error("CV file is empty");

      const url = URL.createObjectURL(pdf);
      const link = document.createElement("a");
      link.href = url;
      link.download = CV_FILENAME;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus("downloaded");
    } catch {
      setHasError(true);
      setStatus("idle");
    }
  }

  return (
    <div className="relative text-right">
      <DownloadButton
        downloadStatus={status}
        progress={progress}
        onClick={downloadCv}
        className="shadow-sm transition-shadow hover:shadow-lg"
      />
      <p
        role="status"
        className={
          hasError
            ? "absolute right-0 top-full z-10 mt-1 w-48 rounded-md bg-background px-2 py-1 text-xs shadow-sm"
            : "sr-only"
        }
      >
        {hasError && "Couldn’t download the CV. Try again."}
        {status === "downloading" && "Downloading CV."}
        {status === "downloaded" && "CV download is ready."}
      </p>
    </div>
  );
}
