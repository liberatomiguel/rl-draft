"use client";

/**
 * Account UI (v1.4) — lives on the Profile.
 *  · <ProfileNickname>  — the display name + a pencil to edit it, shown INSIDE
 *    the rank card (the profile-identity card). Signed-in only.
 *  · <AccountSection>   — the email one-time-code sign-in incentive, shown only
 *    when signed OUT. The signed-in controls (sign out, delete) live in the
 *    profile rank card + danger zone now.
 * Both render nothing when accounts aren't configured, so the guest profile is
 * unchanged.
 */

import { useRef, useState } from "react";
import { useCopy, useUiLocale } from "@/content/copy";
import { sfx } from "@/lib/sfx";
import {
  linkedProviders,
  linkProvider,
  OAUTH_PROVIDERS,
  sendEmailCode,
  signInWithProvider,
  verifyEmailCode,
  type OAuthProvider,
} from "@/lib/supabase";
import { captchaToken } from "@/lib/turnstile";
import { useAccountStore } from "@/store/accountStore";
import { useProfileStore } from "@/store/profileStore";
import { isVerified } from "@/data/cosmetics";
import { VerifiedSeal } from "@/components/ui/VerifiedSeal";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { PencilIcon } from "@/components/ui/icons";

type L = ReturnType<typeof useCopy>["LEADERBOARDS_UI"];

// --- Nickname (in the rank card) -----------------------------------------

export function ProfileNickname() {
  const { LEADERBOARDS_UI: L } = useCopy();
  const enabled = useAccountStore((s) => s.enabled);
  const status = useAccountStore((s) => s.status);
  const username = useAccountStore((s) => s.username);
  const setUsername = useAccountStore((s) => s.setUsername);
  // v2.0.17: the Verified seal sits right after the name (no toggle: not a cosmetic).
  const verified = useProfileStore((s) => isVerified(s.grants));

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!enabled || status !== "signedIn" || !username) return null;

  const start = () => {
    setDraft(username);
    setError(null);
    setEditing(true);
  };
  const save = async () => {
    setSaving(true);
    setError(null);
    const res = await setUsername(draft);
    setSaving(false);
    if (res.error === "taken") setError(L.nameTaken);
    else if (res.error) setError(res.error);
    else setEditing(false);
  };

  if (editing) {
    return (
      <div className="mb-1">
        <div className="flex items-center justify-center gap-2 sm:justify-start">
          <input
            value={draft}
            autoFocus
            maxLength={24}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") save();
              if (e.key === "Escape") setEditing(false);
            }}
            className="min-w-0 max-w-[12rem] rounded-lg border border-line bg-bg/60 px-2.5 py-1 text-lg font-bold text-ink outline-none focus:border-orange/60 focus-visible:ring-1 focus-visible:ring-orange/60"
          />
          <Button variant="secondary" size="sm" onClick={save} disabled={saving || !draft.trim()}>
            {L.save}
          </Button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="text-xs text-faint transition-colors hover:text-sub"
          >
            {L.cancel}
          </button>
        </div>
        {error ? <p className="mt-1 text-xs font-semibold text-bad">{error}</p> : null}
      </div>
    );
  }
  return (
    <div className="mb-1 flex items-center justify-center gap-2 sm:justify-start">
      <span className="display truncate text-3xl font-bold uppercase tracking-wide text-ink md:text-4xl">
        {username}
      </span>
      {verified ? <VerifiedSeal size={17} className="-translate-y-[0.6px] md:h-[20px] md:w-[20px] md:-translate-y-[0.75px]" /> : null}
      <button
        type="button"
        onClick={start}
        aria-label={L.displayNameLabel}
        title={L.displayNameLabel}
        className="shrink-0 text-faint transition-colors hover:text-ink"
      >
        <PencilIcon className="h-5 w-5" />
      </button>
    </div>
  );
}

// --- Account section (below the rank card) -------------------------------

/** Signed-OUT only: the email sign-in incentive. The signed-in controls (name,
 *  sign out, delete) live in the profile card + danger zone now. */
export function AccountSection() {
  const { LEADERBOARDS_UI: L } = useCopy();
  const enabled = useAccountStore((s) => s.enabled);
  const status = useAccountStore((s) => s.status);
  if (!enabled || status !== "signedOut") return null;
  return <SignInForm L={L} />;
}

/**
 * v2.0.4: the step after a sign-in that CREATED the account: choose the display
 * name. The account already exists with an automatic name (the email prefix), so
 * closing this keeps that one; a taken name is refused by the database and shown.
 */
export function ChooseNameForm({ L, onDone }: { L: L; onDone: () => void }) {
  const current = useAccountStore((s) => s.username);
  const setUsername = useAccountStore((s) => s.setUsername);
  const [draft, setDraft] = useState(current ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    const next = draft.trim();
    if (!next || busy) return;
    if (next === current) return onDone();
    setBusy(true);
    setError(null);
    const res = await setUsername(next);
    setBusy(false);
    if (res.error === "taken") setError(L.nameTaken);
    else if (res.error) setError(L.nameSaveError);
    else onDone();
  };

  return (
    <div>
      <p className="mb-3 text-sm leading-relaxed text-sub">{L.chooseNameNote}</p>
      <form onSubmit={(e) => { e.preventDefault(); void save(); }} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          aria-label={L.displayNameLabel}
          autoFocus
          required
          maxLength={24}
          autoComplete="nickname"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-line bg-bg/60 px-3 py-2 text-sm font-semibold text-ink outline-none focus:border-orange/60 focus-visible:ring-1 focus-visible:ring-orange/60"
        />
        <Button type="submit" variant="primary" disabled={busy || !draft.trim()}>
          {L.chooseNameSave}
        </Button>
      </form>
      {error ? <p className="mt-2.5 text-xs text-bad" role="alert">{error}</p> : null}
      <p className="mt-2.5 text-xs text-faint">{L.chooseNameLater}</p>
    </div>
  );
}

const PROVIDER_NAME: Record<OAuthProvider, string> = { google: "Google", discord: "Discord" };
/** Each provider's sign-in button colours (white Google button, Discord blurple). */
const PROVIDER_STYLE: Record<OAuthProvider, string> = {
  google: "bg-white text-[#1f1f1f]",
  discord: "bg-[#5865F2] text-white",
};

function ProviderIcon({ provider }: { provider: OAuthProvider }) {
  if (provider === "google") {
    return (
      <svg aria-hidden viewBox="0 0 48 48" className="h-[18px] w-[18px] shrink-0">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="currentColor">
      <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
    </svg>
  );
}

/** v2.0.7: Google / Discord sign-in. No email is sent; an email that already has
 *  an account lands on that account. The click leaves for the provider's page. */
function ProviderButtons({ L, onError }: { L: L; onError: (message: string | null) => void }) {
  const [leaving, setLeaving] = useState<OAuthProvider | null>(null);
  const go = async (provider: OAuthProvider) => {
    if (leaving) return;
    sfx.click();
    onError(null);
    setLeaving(provider);
    const { error } = await signInWithProvider(provider).catch(() => ({ error: "failed" }));
    if (error) {
      setLeaving(null);
      onError(L.providerError);
    }
    // success: the browser is navigating to the provider.
  };
  return (
    <>
      {/* v2.0.8: one full row each, in the provider's own colours (they must read
          as the Google / Discord button and outweigh the email field below). */}
      <div className="flex flex-col gap-2">
        {OAUTH_PROVIDERS.map((p) => (
          <button
            key={p}
            type="button"
            disabled={leaving !== null}
            onClick={() => void go(p)}
            className={`flex min-h-11 w-full items-center justify-center gap-2.5 rounded-lg px-4 py-2 text-sm font-semibold transition-[filter,opacity] hover:brightness-110 active:brightness-95 disabled:opacity-60 sm:min-h-10 ${PROVIDER_STYLE[p]}`}
          >
            <ProviderIcon provider={p} />
            {leaving === p ? L.providerLeaving : L.continueWith(PROVIDER_NAME[p])}
          </button>
        ))}
      </div>
      <p className="display my-3 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.05em] text-faint">
        <span className="h-px flex-1 bg-line" />
        {L.orEmail}
        <span className="h-px flex-1 bg-line" />
      </p>
    </>
  );
}

/** v2.0.7: "Connect Google / Discord" for the signed-in account (profile rank
 *  card, next to Sign out). Only the providers the account does not have yet. */
export function ConnectProviders({ className }: { className: string }) {
  const { LEADERBOARDS_UI: L } = useCopy();
  const session = useAccountStore((s) => s.session);
  const [failed, setFailed] = useState(false);
  if (!session) return null;
  const linked = linkedProviders(session);
  const missing = OAUTH_PROVIDERS.filter((p) => !linked.includes(p));
  const connect = async (provider: OAuthProvider) => {
    setFailed(false);
    const { error } = await linkProvider(provider).catch(() => ({ error: "failed" }));
    if (error) setFailed(true);
  };
  return (
    <>
      {missing.map((p) => (
        <button key={p} type="button" onClick={() => void connect(p)} className={className}>
          {L.connectProvider(PROVIDER_NAME[p])}
        </button>
      ))}
      {failed ? <span role="alert" className="text-xs font-semibold text-bad">{L.providerError}</span> : null}
    </>
  );
}

export function SignInForm({ L, compact = false }: { L: L; compact?: boolean }) {
  // The in-flight email lives in the account store (survives navigation), so the step
  // is DERIVED from it: returning to /profile after a code was sent lands back on the
  // code step with the email remembered — no dead end.
  const pendingEmail = useAccountStore((s) => s.pendingEmail);
  const setPendingEmail = useAccountStore((s) => s.setPendingEmail);
  const step = pendingEmail ? "code" : "email";

  const [email, setEmail] = useState(pendingEmail ?? "");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const inFlight = useRef(false);
  const captchaBox = useRef<HTMLDivElement>(null);
  const lang = useUiLocale();

  /** Send (or resend) a code to `target`. On the send rate-limit we STILL advance to
   *  the code step — a code from a recent request is very likely already valid — so the
   *  player is never blocked from entering one. */
  const send = async (target: string) => {
    const to = target.trim();
    if (!to || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    setNotice(null);
    sfx.click();
    try {
      const { error, code: errCode } = await sendEmailCode(to, await captchaToken(captchaBox.current, lang));
      const rateLimited = errCode === "over_email_send_rate_limit" || /after \d+ second/i.test(error ?? "");
      if (!error || rateLimited) {
        setPendingEmail(to);
        if (rateLimited) setNotice(L.codeRateLimited);
      } else {
        setError(L.sendError);
      }
    } catch {
      setError(L.sendError);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const verify = async () => {
    if (!pendingEmail || code.trim().length < 4 || inFlight.current) return;
    inFlight.current = true;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      const { error, code: errCode } = await verifyEmailCode(pendingEmail, code.trim());
      if (error) setError(errCode === "otp_expired" ? L.codeExpired : L.authError);
    } catch {
      setError(L.authError);
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
    // success flips status via the account store (clears pendingEmail), unmounting this.
  };

  const useAnotherEmail = () => {
    setPendingEmail(null);
    setCode("");
    setError(null);
    setNotice(null);
  };

  const content = (
    <>
      {!compact ? <><h3 className="display mb-1.5 text-lg uppercase leading-none text-ink">{L.signInTitle}</h3>
      <p className="mb-4 text-sm leading-relaxed text-sub">{L.guestNote}</p></> : null}
      {step === "email" ? <ProviderButtons L={L} onError={setError} /> : null}
      {step === "email" ? (
        <form onSubmit={(e) => { e.preventDefault(); void send(email); }} className="flex flex-col gap-2.5 sm:flex-row">
          <input
            type="email"
            aria-label={L.emailLabel}
            required
            autoFocus={compact}
            inputMode="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={L.emailPlaceholder}
            className="min-w-0 flex-1 rounded-lg border border-line bg-bg/60 px-3 py-2 text-sm text-ink outline-none focus:border-orange/60 focus-visible:ring-1 focus-visible:ring-orange/60"
          />
          <Button type="submit" variant="primary" disabled={busy || !email.trim()}>
            {busy ? L.sending : L.sendCode}
          </Button>
        </form>
      ) : (
        <div>
          <p className="mb-2.5 text-xs text-sub">{L.codeSentTo(pendingEmail ?? "")}</p>
          <form onSubmit={(e) => { e.preventDefault(); void verify(); }} className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              aria-label={L.codeLabel}
              autoFocus={compact}
              required
              minLength={4}
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 10))}
              placeholder={L.codePlaceholder}
              className="min-w-0 flex-1 rounded-lg border border-line bg-bg/60 px-3 py-2 font-mono text-sm text-ink outline-none focus:border-orange/60 focus-visible:ring-1 focus-visible:ring-orange/60"
            />
            <Button type="submit" variant="primary" disabled={busy || code.length < 4}>
              {busy ? L.verifying : L.verify}
            </Button>
          </form>
          <div className="mt-2.5 flex items-center gap-3 text-xs">
            <button
              type="button"
              onClick={() => send(pendingEmail ?? "")}
              disabled={busy}
              className="text-faint underline-offset-2 hover:text-sub hover:underline disabled:opacity-50"
            >
              {L.resendCode}
            </button>
            <span className="text-line">·</span>
            <button
              type="button"
              onClick={useAnotherEmail}
              disabled={busy}
              className="text-faint underline-offset-2 hover:text-sub hover:underline disabled:opacity-50"
            >
              {L.useAnotherEmail}
            </button>
          </div>
        </div>
      )}
      {/* Turnstile (#403): empty unless Cloudflare asks for a click. */}
      <div ref={captchaBox} className="mt-3 empty:hidden" />
      {notice ? <p role="status" className="mt-3 text-xs font-semibold text-sub">{notice}</p> : null}
      {error ? <p role="alert" className="mt-3 text-xs font-semibold text-bad">{error}</p> : null}
    </>
  );
  // A plain board: signing in is an offer, not a state, so no coloured hairline.
  return compact ? content : <Panel className="mb-6 p-5">{content}</Panel>;
}
