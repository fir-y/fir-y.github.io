/** Awalan path untuk file di /public saat situs berada di sub-path (GitHub Pages). */
export const asset = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;
