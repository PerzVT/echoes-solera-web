"use client";

import { useRouter } from "next/navigation";
import { createContext, useCallback, useContext, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { AuthDialog, type AuthMode } from "@/components/account/AuthDialog";
import { PlusPrompt, type PlusPromptEpisode } from "@/components/plus/PlusPrompt";
import { parseViewer, readSession, subscribeSession, writeSession, type Viewer } from "@/lib/session";

interface ViewerValue {
  viewer: Viewer | null;
  signOut: () => void;
  openAuth: (mode: AuthMode) => void;
  openPlusPrompt: (episode: PlusPromptEpisode) => void;
}

const ViewerContext = createContext<ViewerValue | null>(null);

export function ViewerProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const raw = useSyncExternalStore(subscribeSession, readSession, () => null);
  const viewer = useMemo(() => parseViewer(raw), [raw]);
  const [auth, setAuth] = useState<{ mode: AuthMode; thenPlus: boolean } | null>(null);
  const [plusEpisode, setPlusEpisode] = useState<PlusPromptEpisode | null>(null);

  const openAuth = useCallback((mode: AuthMode) => setAuth({ mode, thenPlus: false }), []);
  const openPlusPrompt = useCallback((episode: PlusPromptEpisode) => setPlusEpisode(episode), []);
  const signOut = useCallback(() => writeSession(null), []);

  const value = useMemo(() => ({ viewer, signOut, openAuth, openPlusPrompt }), [viewer, signOut, openAuth, openPlusPrompt]);

  return (
    <ViewerContext.Provider value={value}>
      {children}
      <PlusPrompt
        episode={plusEpisode}
        signedIn={viewer !== null}
        onClose={() => setPlusEpisode(null)}
        onJoin={() => {
          setPlusEpisode(null);
          setAuth({ mode: "join", thenPlus: true });
        }}
      />
      <AuthDialog
        mode={auth?.mode ?? null}
        onModeChange={(mode) => setAuth((current) => (current ? { ...current, mode } : current))}
        onClose={() => setAuth(null)}
        onSignedIn={(next) => {
          const thenPlus = auth?.thenPlus ?? false;
          writeSession(next);
          setAuth(null);
          if (thenPlus) router.push("/plus");
        }}
      />
    </ViewerContext.Provider>
  );
}

export function useViewer(): ViewerValue {
  const value = useContext(ViewerContext);
  if (!value) throw new Error("useViewer must be used inside ViewerProvider");
  return value;
}
