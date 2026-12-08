"use client";

import { Mail } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { Dialog } from "@/components/ui/Dialog";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles, fieldStyles } from "@/components/ui/styles";
import { viewerFromEmail, type Viewer } from "@/lib/session";

export type AuthMode = "join" | "login";

const COPY: Record<AuthMode, { title: string; switchPrompt: string; switchLabel: string; other: AuthMode }> = {
  join: { title: "Join for free", switchPrompt: "Already have an account?", switchLabel: "Log in", other: "login" },
  login: { title: "Log in", switchPrompt: "New to Swoon?", switchLabel: "Join for free", other: "join" },
};

const GOOGLE_VIEWER: Viewer = { name: "Swoon viewer", email: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function GoogleMark() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.7Z" />
      <path fill="#34A853" d="M12 24c3.2 0 6-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.7-4.9H1.3v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.3 14.4a7.2 7.2 0 0 1 0-4.7V6.6h-4a12 12 0 0 0 0 10.9l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
    </svg>
  );
}

function AuthOptions({ mode, onModeChange, onSignedIn }: { mode: AuthMode; onModeChange: (mode: AuthMode) => void; onSignedIn: (viewer: Viewer) => void }) {
  const copy = COPY[mode];
  const emailId = useId();
  const errorId = useId();
  const [emailOpen, setEmailOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const value = email.trim();
    if (!EMAIL_PATTERN.test(value)) {
      setError(true);
      return;
    }
    onSignedIn(viewerFromEmail(value));
  };

  return (
    <div className="space-y-3 pt-6">
      <button
        type="button"
        onClick={() => onSignedIn(GOOGLE_VIEWER)}
        className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-ink px-5 text-body font-semibold text-canvas transition-colors hover:bg-ink/90"
      >
        <GoogleMark />
        Continue with Google
      </button>
      {emailOpen ? (
        <form onSubmit={submit} noValidate className="space-y-3 pt-2 text-left">
          <div className="flex flex-col gap-1.5">
            <label htmlFor={emailId} className="text-meta font-semibold text-ink">
              Email
            </label>
            <input
              id={emailId}
              type="email"
              autoComplete="email"
              autoFocus
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError(false);
              }}
              placeholder="name@example.com"
              aria-invalid={error}
              aria-describedby={error ? errorId : undefined}
              className={`${fieldStyles} w-full ${error ? "border-action-hover" : ""}`}
            />
            {error ? (
              <p id={errorId} className="text-meta font-semibold text-action-hover">
                Enter a full email address, like name@example.com.
              </p>
            ) : null}
          </div>
          <button type="submit" className={`${buttonStyles.primary} w-full rounded-full`}>
            Continue
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setEmailOpen(true)}
          className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-raised-hover px-5 text-body font-semibold text-ink transition-colors hover:bg-control-line/40"
        >
          <Mail aria-hidden className="size-5" />
          Continue with email
        </button>
      )}
      <p className="pt-3 text-meta text-secondary">
        {copy.switchPrompt}{" "}
        <button type="button" onClick={() => onModeChange(copy.other)} className="font-semibold text-ink underline underline-offset-4 hover:text-action-hover">
          {copy.switchLabel}
        </button>
      </p>
    </div>
  );
}

export function AuthDialog({
  mode,
  onModeChange,
  onClose,
  onSignedIn,
}: {
  mode: AuthMode | null;
  onModeChange: (mode: AuthMode) => void;
  onClose: () => void;
  onSignedIn: (viewer: Viewer) => void;
}) {
  return (
    <Dialog
      open={mode !== null}
      onClose={onClose}
      title={COPY[mode ?? "join"].title}
      centered
      lead={<Logo className="mb-3 block h-8 w-auto text-ink" />}
      className="text-center"
    >
      {mode ? <AuthOptions key={mode} mode={mode} onModeChange={onModeChange} onSignedIn={onSignedIn} /> : null}
    </Dialog>
  );
}
