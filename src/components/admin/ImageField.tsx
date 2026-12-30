"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { btnSmall, hint, label } from "./ui";

const MAX_SIDE = 1600;
const MAX_UPLOAD = 4 * 1024 * 1024;

function withTimeout<T>(p: Promise<T>, ms: number, what: string) {
  return Promise.race([p, new Promise<T>((_, rej) => setTimeout(() => rej(new Error(what)), ms))]);
}

// Reads the picture through an <img>, which works in every browser (some block createImageBitmap).
function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = document.createElement("img");
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Couldn't read that image. Try a JPG or PNG."));
    img.src = url;
  });
}

// Shrinks the flyer in the browser (long side 1600px, WebP or JPG), so uploads are quick even on phone data.
async function shrink(file: File, img: HTMLImageElement): Promise<{ blob: Blob; w: number; h: number }> {
  const scale = Math.min(1, MAX_SIDE / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.round(img.naturalWidth * scale);
  const h = Math.round(img.naturalHeight * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("no canvas");
  ctx.drawImage(img, 0, 0, w, h);
  const toBlob = (type: string, q: number) => withTimeout(new Promise<Blob | null>((r) => canvas.toBlob(r, type, q)), 10000, "slow");
  let blob = await toBlob("image/webp", 0.8);
  if (!blob || blob.type !== "image/webp") blob = await toBlob("image/jpeg", 0.82);
  if (!blob) throw new Error("no blob");
  return { blob, w, h };
}

/** Shrinks when it can; if the browser won't (privacy settings, old phones), sends the original. */
async function prepare(file: File) {
  const img = await withTimeout(loadImage(file), 20000, "Couldn't open that image. Try a JPG or PNG.");
  try {
    const out = await shrink(file, img);
    if (out.blob.size > 0 && out.blob.size < file.size * 1.2) return out;
  } catch {
    // fall through to the original file
  }
  if (file.size > MAX_UPLOAD) throw new Error("That image is over 4 MB and this browser couldn't shrink it. Try a smaller copy or another browser.");
  return { blob: file as Blob, w: img.naturalWidth, h: img.naturalHeight };
}

/** Shrinks a photo in the browser and stores it. Returns its new address and size. */
export async function uploadImage(file: File, onProgress?: (pct: number) => void): Promise<{ url: string; w: number; h: number; preview: string }> {
  if (file.type && !/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error("Use a JPG, PNG or WebP image. iPhone HEIC photos: share them as JPG first.");
  const { blob, w, h } = await prepare(file);
  const ext = { "image/webp": ".webp", "image/jpeg": ".jpg", "image/png": ".png" }[blob.type] ?? ".jpg";
  const fd = new FormData();
  fd.append("file", new File([blob], file.name.replace(/\.\w+$/, "") + ext, { type: blob.type }));
  fd.append("w", String(w));
  fd.append("h", String(h));
  // XMLHttpRequest rather than fetch, because it reports how much has gone up (slow connections need to see it moving)
  const json = await new Promise<{ url: string; w: number; h: number }>((resolve, reject) => {
    const x = new XMLHttpRequest();
    x.open("POST", "/api/admin/upload");
    x.timeout = 240000;
    x.responseType = "json";
    x.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
    x.onload = () => (x.status < 300 && x.response?.url ? resolve(x.response) : reject(new Error(x.response?.error ?? (x.status === 413 ? "That image is too big. Try a smaller copy." : "Upload failed. Try again."))));
    x.onerror = () => reject(new Error("The connection dropped. Choose the photo again to retry."));
    x.ontimeout = () => reject(new Error("The upload took too long. Check the connection and try again."));
    x.send(fd);
  });
  // shown from this device, so the photo isn't downloaded again just to preview it
  return { ...json, preview: URL.createObjectURL(blob) };
}

export default function ImageField({
  initial,
  name = "image",
  title = "Flyer",
  onChange,
}: {
  onChange?: (url: string, preview: string) => void;
  initial?: { url: string; w: number; h: number };
  name?: string;
  title?: string;
}) {
  const [img, setImg] = useState<{ url: string; w: number; h: number; preview?: string } | null>(initial?.url ? initial : null);
  const [busy, setBusy] = useState(false);
  const [pct, setPct] = useState(0);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const upload = async (file?: File | null) => {
    if (!file) return;
    if (file.type && !/^image\/(jpeg|png|webp)$/.test(file.type)) return setError("Use a JPG, PNG or WebP image. iPhone HEIC photos: share them as JPG first.");
    setBusy(true);
    setPct(0);
    setError("");
    try {
      const json = await uploadImage(file, setPct);
      setImg(json);
      onChange?.(json.url, json.preview);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div>
      <span className={label}>{title}</span>
      <p className={hint}>Any shape works: tall, square or wide. Big photos are shrunk automatically.</p>
      <input type="hidden" name={name} value={img?.url ?? ""} />
      <input type="hidden" name="w" value={img?.w ?? ""} />
      <input type="hidden" name="h" value={img?.h ?? ""} />
      <div
        onDragOver={(e) => (e.preventDefault(), setOver(true))}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          upload(e.dataTransfer.files[0]);
        }}
        className={`mt-2 flex flex-col items-center gap-4 rounded-2xl border-2 border-dashed p-4 transition-colors sm:flex-row ${over ? "border-ganga bg-ganga/5" : "border-ink/15 bg-ivory"}`}
      >
        {img ? (
          <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl bg-night sm:w-40">
            {img.preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={img.preview} alt="Current photo" className="absolute inset-0 h-full w-full object-contain" />
            ) : (
              <Image src={img.url} alt="Current photo" fill sizes="160px" className="object-contain" />
            )}
          </div>
        ) : (
          <div className="grid h-48 w-full shrink-0 place-items-center rounded-xl bg-white text-ink/40 ring-1 ring-ink/10 sm:w-40">
            <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="9" cy="9" r="2" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        )}
        <div className="text-center sm:text-left">
          {busy ? (
            <div role="status">
              <p className="font-semibold">{pct < 100 ? `Uploading, ${pct}%` : "Almost done"}</p>
              <div className="mt-2 h-2 w-48 overflow-hidden rounded-full bg-ink/10"><div className="h-full bg-gold transition-[width]" style={{ width: `${pct}%` }} /></div>
              <p className="mt-2 text-sm text-ink/60">Keep this page open. You can fill in the rest while it goes up.</p>
            </div>
          ) : (
            <>
              <button type="button" onClick={() => inputRef.current?.click()} className={`${btnSmall} !min-h-11 bg-white`}>
                {img ? "Change photo" : "Choose a photo"}
              </button>
              <p className="mt-2 hidden text-sm text-ink/60 lg:block">or drop one here</p>
            </>
          )}
          <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} onChange={(e) => upload(e.target.files?.[0])} aria-label={`${title} image`} />
        </div>
      </div>
      {error && <p role="alert" className="mt-2 text-sm font-semibold text-terra-deep">{error}</p>}
    </div>
  );
}
