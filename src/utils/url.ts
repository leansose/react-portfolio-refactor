/** Resolves a path under `public/` against the document, including when used inside a CSS custom property. */
export const publicUrl = (path: string) => new URL(`${import.meta.env.BASE_URL}${path}`, document.baseURI).href;
