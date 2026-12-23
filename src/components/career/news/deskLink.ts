/**
 * The way to a view, a letter or a story of the inbox from a notice. The
 * inbox reads the hash on mount or on "hashchange"; a client push fires
 * neither once the screen is up, so it is told when the page is there.
 */
export function openDesk(push: (href: string) => void, hash: string): void {
  push(`/career/news#${encodeURIComponent(hash)}`);
  let tries = 0;
  const nudge = () => {
    if (window.location.pathname.startsWith("/career/news")) window.dispatchEvent(new HashChangeEvent("hashchange"));
    else if (++tries < 20) window.setTimeout(nudge, 50);
  };
  window.setTimeout(nudge, 50);
}
