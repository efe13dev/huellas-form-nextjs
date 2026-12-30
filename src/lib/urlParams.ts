"use client";

export function setUrlParams(params: Record<string, string | null>) {
  const url = new URL(window.location.href);

  for (const [key, value] of Object.entries(params)) {
    if (value === null) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, value);
    }
  }

  window.history.pushState({}, "", url);
}
