/**
 * v2.3.12 (#403): Cloudflare Turnstile on the email sign-in. A flood of code
 * requests could use up the project's 30 emails an hour and lock every player out
 * of email sign-in; Supabase refuses a request with no valid token once its CAPTCHA
 * setting is on. Google and Discord need none.
 *
 * The script loads on the first request for a code, never before. A challenge that
 * cannot run (blocked script, no network, an unlisted host) answers `undefined` and
 * the request goes without a token: the server decides.
 */

/** Public by design: it names the widget. Its secret lives only in Supabase. */
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAG7oJINhoOeNoeTM";
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
/** The script's own wait. Past it the code is asked for without a token. */
const LOAD_MS = 8_000;
/** The whole challenge, a click on the box included. */
const SOLVE_MS = 60_000;

interface TurnstileApi {
  render(el: HTMLElement, options: Record<string, unknown>): string | undefined;
  remove(id: string): void;
}
const api = (): TurnstileApi | undefined => (window as unknown as { turnstile?: TurnstileApi }).turnstile;

let loading: Promise<boolean> | null = null;
function load(): Promise<boolean> {
  if (api()) return Promise.resolve(true);
  loading ??= new Promise<boolean>((resolve) => {
    const script = document.createElement("script");
    const end = (ok: boolean) => {
      clearTimeout(timer);
      if (!ok) {
        script.remove();
        loading = null; // the next request tries again
      }
      resolve(ok);
    };
    const timer = setTimeout(() => end(false), LOAD_MS);
    script.src = SCRIPT;
    script.async = true;
    script.onload = () => end(Boolean(api()));
    script.onerror = () => end(false);
    document.head.append(script);
  });
  return loading;
}

/** One single-use token, or `undefined`. Anything the player must click shows in `box`. */
export async function captchaToken(box: HTMLElement | null, language: string): Promise<string | undefined> {
  if (!box || !(await load())) return undefined;
  return new Promise((resolve) => {
    let id: string | undefined;
    let over = false;
    const end = (token?: string) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      // After the callback: the widget may still be on the stack.
      setTimeout(() => {
        try {
          if (id !== undefined) api()?.remove(id);
        } catch {
          // already gone with its box
        }
      });
      resolve(token);
    };
    const timer = setTimeout(() => end(), SOLVE_MS);
    const fail = () => {
      end();
      return true; // handled: nothing for the console
    };
    try {
      id = api()?.render(box, {
        sitekey: SITE_KEY,
        appearance: "interaction-only",
        theme: "dark",
        size: "flexible",
        language,
        callback: (token: string) => end(token),
        "error-callback": fail,
        "timeout-callback": fail,
        "unsupported-callback": fail,
      });
      if (id === undefined) end();
    } catch {
      end();
    }
  });
}
