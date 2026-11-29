const resolvedUrls = new Map<string, string>();
const inFlight = new Map<string, Promise<string>>();
const listeners = new Map<string, Set<(fraction: number) => void>>();

function notifyProgress(src: string, fraction: number) {
  const subs = listeners.get(src);
  if (!subs) return;
  subs.forEach((cb) => cb(fraction));
}

export function getCachedVideoBlobUrl(src: string): string | undefined {
  return resolvedUrls.get(src);
}

export function loadVideoBlobUrl(
  src: string,
  onProgress?: (fraction: number) => void
): Promise<string> {
  const cached = resolvedUrls.get(src);
  if (cached) {
    onProgress?.(1);
    return Promise.resolve(cached);
  }

  if (onProgress) {
    let subs = listeners.get(src);
    if (!subs) {
      subs = new Set();
      listeners.set(src, subs);
    }
    subs.add(onProgress);
  }

  const existing = inFlight.get(src);
  if (existing) {
    return existing;
  }

  const requestPromise = (async () => {
    const response = await fetch(src, { credentials: 'same-origin' });
    if (!response.ok) {
      throw new Error(`Failed to fetch video ${src}: ${response.status}`);
    }

    const total = Number(response.headers.get('content-length')) || 0;
    const contentType = response.headers.get('content-type') || 'video/mp4';
    let blob: Blob;

    if (response.body && total > 0) {
      const reader = response.body.getReader();
      const chunks: BlobPart[] = [];
      let received = 0;
      let lastEmitted = 0;
      let lastTime = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          chunks.push(new Uint8Array(value));
          received += value.byteLength;
          const fraction = Math.min(received / total, 0.99);
          const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
          if (fraction - lastEmitted >= 0.04 || now - lastTime >= 80) {
            lastEmitted = fraction;
            lastTime = now;
            notifyProgress(src, fraction);
          }
        }
      }

      blob = new Blob(chunks, { type: contentType });
    } else {
      blob = await response.blob();
    }

    const blobUrl = URL.createObjectURL(blob);
    resolvedUrls.set(src, blobUrl);
    notifyProgress(src, 1);
    return blobUrl;
  })()
    .catch((error) => {
      inFlight.delete(src);
      throw error;
    })
    .finally(() => {
      inFlight.delete(src);
      listeners.delete(src);
    });

  inFlight.set(src, requestPromise);
  return requestPromise;
}
