"use client";

import React from "react";
import { convertHeicToJpeg } from "@/lib/convert";
import { saveAs } from "file-saver";
import JSZip from "jszip";

type SelectedFile = {
  id: string;
  file: File;
  previewUrl: string;
  status: "pending" | "converting" | "done" | "error";
  errorMessage?: string;
  outputBlob?: Blob;
  outputUrl?: string;
  heicPreviewOk?: boolean;
};

export function Converter(): React.ReactElement {
  const [files, setFiles] = React.useState<SelectedFile[]>([]);
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isZipping, setIsZipping] = React.useState(false);

  React.useEffect(() => {
    return () => {
      files.forEach((f) => {
        URL.revokeObjectURL(f.previewUrl);
        if (f.outputUrl) URL.revokeObjectURL(f.outputUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleFiles(selected: FileList | File[]): Promise<void> {
    const incoming: SelectedFile[] = Array.from(selected)
      .filter((f) => /\.(heic|heif)$/i.test(f.name) || /image\/(heic|heif)/i.test(f.type))
      .map((file) => ({
        id: `${file.name}-${file.size}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        status: "pending",
        heicPreviewOk: true,
      }));

    if (incoming.length === 0) return;

    setFiles((prev) => [...prev, ...incoming]);

    // Convert sequentially to reduce CPU spikes and memory pressure for huge batches
    for (const item of incoming) {
      setFiles((prev) => prev.map((f) => (f.id === item.id ? { ...f, status: "converting" } : f)));
      try {
        const blob = await convertHeicToJpeg(item.file, 1);
        const url = URL.createObjectURL(blob);
        setFiles((prev) =>
          prev.map((f) => (f.id === item.id ? { ...f, status: "done", outputBlob: blob, outputUrl: url } : f))
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : "Conversion failed";
        setFiles((prev) => prev.map((f) => (f.id === item.id ? { ...f, status: "error", errorMessage: message } : f)));
      }
    }
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>): void {
    if (e.target.files) void handleFiles(e.target.files);
    if (inputRef.current) inputRef.current.value = ""; // allow re-selecting same files
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>): void {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      void handleFiles(e.dataTransfer.files);
    }
  }

  function downloadOne(file: SelectedFile): void {
    if (!file.outputBlob) return;
    const name = file.file.name.replace(/\.(heic|heif)$/i, "").concat(".jpg");
    saveAs(file.outputBlob, name);
  }

  async function downloadAllZip(): Promise<void> {
    const completed = files.filter((f) => f.status === "done" && f.outputBlob);
    if (completed.length === 0) return;
    setIsZipping(true);
    try {
      const zip = new JSZip();
      completed.forEach((f) => {
        const name = f.file.name.replace(/\.(heic|heif)$/i, "").concat(".jpg");
        if (f.outputBlob) zip.file(name, f.outputBlob);
      });
      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, `heic-to-jpg-${Date.now()}.zip`);
    } finally {
      setIsZipping(false);
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
        className={[
          "border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center transition-colors",
          isDragging ? "border-blue-500 bg-blue-50/40 dark:bg-blue-950/20" : "border-neutral-300 dark:border-neutral-700",
        ].join(" ")}
      >
        <input
          ref={inputRef}
          id="file-input"
          type="file"
          accept="image/heic,image/heif,.heic,.heif"
          multiple
          className="sr-only"
          onChange={onInputChange}
        />
        <label htmlFor="file-input" className="cursor-pointer block">
          <div className="mx-auto max-w-xl">
            <div className="text-lg">Drag & drop your HEIC photos here</div>
            <div className="mt-1 text-sm text-neutral-500">or click to choose files</div>
          </div>
          <div className="mt-6 inline-flex items-center gap-3 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 px-5 py-2 text-sm font-medium">
            <span>Select HEIC files</span>
          </div>
        </label>
      </div>

      {files.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-medium flex items-center gap-3">
              <span>Files</span>
              {(() => {
                const total = files.length;
                const numFinished = files.filter((f) => f.status === "done" || f.status === "error").length;
                const hasConverting = files.some((f) => f.status === "converting");
                const current = Math.min(numFinished + (hasConverting ? 1 : 0), total);
                if (numFinished < total) {
                  return (
                    <span className="text-sm text-neutral-500 tabular-nums">{current} of {total}</span>
                  );
                }
                return null;
              })()}
            </h2>
            <button
              onClick={() => void downloadAllZip()}
              disabled={
                isZipping || files.length === 0 || files.some((f) => f.status !== "done")
              }
              className="rounded-full px-4 py-2 text-sm bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 disabled:opacity-50"
            >
              {isZipping ? "Preparing ZIP…" : "Download all"}
            </button>
          </div>

          <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {files.map((f) => (
              <li key={f.id} className="border rounded-xl p-4 flex gap-4 items-start border-neutral-200 dark:border-neutral-800">
                <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center">
                  {f.status === "done" && f.outputUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={f.outputUrl} alt="JPEG preview" className="w-full h-full object-cover" />
                  ) : f.heicPreviewOk ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={f.previewUrl}
                      alt="HEIC preview"
                      className="w-full h-full object-cover"
                      onError={() =>
                        setFiles((prev) => prev.map((x) => (x.id === f.id ? { ...x, heicPreviewOk: false } : x)))
                      }
                    />
                  ) : (
                    <span className="text-xs text-neutral-500">.HEIC</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-medium truncate" title={f.file.name}>
                    {f.file.name}
                  </div>
                  <div className="text-xs text-neutral-500 mt-1">
                    {(f.file.size / 1024 / 1024).toFixed(2)} MB
                  </div>
                  <div className="mt-2 text-sm">
                    {f.status === "pending" && <span className="text-neutral-500">Queued</span>}
                    {f.status === "converting" && <span className="text-blue-600">Converting…</span>}
                    {f.status === "done" && <span className="text-green-600">Ready</span>}
                    {f.status === "error" && (
                      <span className="text-red-600">{f.errorMessage ?? "Conversion failed"}</span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => downloadOne(f)}
                    disabled={f.status !== "done"}
                    className="rounded-full px-3 py-1.5 text-sm bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 disabled:opacity-50"
                    aria-label={`Download ${f.file.name} as JPG`}
                  >
                    Download JPG
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}


