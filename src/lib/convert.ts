export async function convertHeicToJpeg(file: File, quality: number): Promise<Blob> {
  // Lazy-load to avoid SSR issues (heic2any accesses window at import time)
  const heic2any = (await import("heic2any")).default as (
    options: { blob: Blob; toType: string; quality?: number }
  ) => Promise<Blob | Blob[]>;

  const inputBlob = file as unknown as Blob;
  const result = await heic2any({ blob: inputBlob, toType: "image/jpeg", quality });
  const outputBlob = Array.isArray(result) ? result[0] : result;
  return outputBlob;
}


