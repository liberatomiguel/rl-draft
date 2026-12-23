/** The clock's media controls, one size (HQ and the career's bar). */
const cls = "size-3.5 shrink-0 fill-current";

export const PlayGlyph = () => <svg viewBox="0 0 12 12" className={cls} aria-hidden><path d="M2.5 1.2v9.6L11 6z" /></svg>;
export const PauseGlyph = () => <svg viewBox="0 0 12 12" className={cls} aria-hidden><path d="M2 1.5h3v9H2zM7 1.5h3v9H7z" /></svg>;
export const StopGlyph = () => <svg viewBox="0 0 12 12" className={cls} aria-hidden><path d="M2 2h8v8H2z" /></svg>;
export const SkipGlyph = () => <svg viewBox="0 0 12 12" className={cls} aria-hidden><path d="M1 1.8v8.4L5.6 6zM5.6 1.8v8.4L10.2 6zM10 1.8h1.5v8.4H10z" /></svg>;
