"use client";

import { Captions, Lock, Maximize, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { MediaImage } from "@/components/ui/MediaImage";
import { Logo } from "@/components/ui/Logo";
import { buttonStyles } from "@/components/ui/styles";
import { useViewer } from "@/context/viewer";
import { episodeAccess, episodesOf, episodeTitle, type Episode, type FlagshipSeries } from "@/data/catalog";
import { plus } from "@/data/plus";
import { UnlocksIn } from "@/components/plus/UnlocksIn";
import { formatClock } from "@/lib/format";
import { mediaUrl } from "@/lib/media";
import { EpisodeRail } from "./EpisodeRail";

type Status = "idle" | "playing" | "paused" | "failed";

function ControlButton({
  label,
  onClick,
  pressed,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  pressed?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      disabled={disabled}
      className={`grid size-11 shrink-0 place-items-center rounded-full text-ink hover:bg-raised disabled:cursor-not-allowed disabled:text-secondary disabled:opacity-50 disabled:hover:bg-transparent ${
        pressed ? "bg-raised" : ""
      }`}
    >
      {children}
    </button>
  );
}

export function WatchExperience({ series, episode }: { series: FlagshipSeries; episode: Episode }) {
  const router = useRouter();
  const { openPlusPrompt } = useViewer();
  const episodes = episodesOf(series);
  const position = episodes.findIndex((item) => item.order === episode.order);
  const previous = position > 0 ? episodes[position - 1] : undefined;
  const next = episodes[position + 1];
  const locked = episodeAccess(series, episode) !== "free";

  const videoRef = useRef<HTMLVideoElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(episode.durationSeconds);
  const [captionsOn, setCaptionsOn] = useState(false);
  const [caption, setCaption] = useState("");

  const promptFor = (target: Episode) =>
    openPlusPrompt({ seriesTitle: series.title, title: episodeTitle(target), label: target.label, unlocksOn: target.unlocksOn });

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => setStatus("paused"));
    else video.pause();
  };

  const goTo = (target: Episode) => {
    if (target.order === episode.order) {
      if (locked) promptFor(target);
      else togglePlay();
      return;
    }
    const access = episodeAccess(series, target);
    if (access === "early") promptFor(target);
    else if (access === "free") router.push(`/watch/${series.slug}/${target.order}`);
  };

  const toggleFullscreen = () => {
    const box = boxRef.current;
    if (!box) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void box.requestFullscreen?.().catch(() => undefined);
  };

  const attachCaptions = useCallback((node: HTMLTrackElement | null) => {
    if (!node) return;
    const track = node.track;
    track.mode = "hidden";
    const onCueChange = () => {
      const active = track.activeCues ? Array.from(track.activeCues) : [];
      setCaption(
        active
          .map((cue) => (cue instanceof VTTCue ? cue.text : ""))
          .join("\n")
          .trim(),
      );
    };
    track.addEventListener("cuechange", onCueChange);
    return () => track.removeEventListener("cuechange", onCueChange);
  }, []);

  const playing = status === "playing";
  const progress = duration > 0 ? Math.min(100, (time / duration) * 100) : 0;

  let picture: ReactNode;
  if (locked) {
    picture = (
      <>
        <MediaImage src={episode.thumbnail} alt="" fill priority sizes="540px" className="object-cover" />
        <div className="absolute inset-0 grid place-items-center bg-scrim/70 p-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <Lock aria-hidden className="size-6 text-ink" />
            <p className="text-body font-semibold text-ink"><UnlocksIn date={episode.unlocksOn} /></p>
            <button type="button" onClick={() => promptFor(episode)} className={buttonStyles.primary}>
              Get {plus.name}
            </button>
          </div>
        </div>
      </>
    );
  } else if (status === "failed") {
    picture = (
      <>
        <MediaImage src={episode.thumbnail} alt="" fill priority sizes="540px" className="object-cover" />
        <div className="absolute inset-0 grid place-items-center bg-scrim/80 p-6 text-center">
          <div className="space-y-3">
            <p className="text-body text-ink">This episode couldn&rsquo;t load. Check your connection and try again.</p>
            <button type="button" onClick={() => setStatus("idle")} className={buttonStyles.secondary}>
              Try again
            </button>
          </div>
        </div>
      </>
    );
  } else {
    picture = (
      <>
        <video
          ref={videoRef}
          crossOrigin="anonymous"
          src={mediaUrl(episode.video)}
          poster={mediaUrl(episode.thumbnail)}
          autoPlay
          playsInline
          preload="metadata"
          muted={muted}
          aria-label={`${series.title}, ${episodeTitle(episode)}`}
          className="absolute inset-0 h-full w-full object-cover"
          onClick={togglePlay}
          onLoadedMetadata={(event) => {
            const length = event.currentTarget.duration;
            if (Number.isFinite(length)) setDuration(length);
          }}
          onPlay={() => setStatus("playing")}
          onPause={() => setStatus("paused")}
          onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
          onEnded={() => {
            setStatus("paused");
            if (next) goTo(next);
          }}
          onError={() => setStatus("failed")}
        >
          <track ref={attachCaptions} kind="captions" src={mediaUrl(episode.captions)} srcLang="en" label="English" />
        </video>
        {captionsOn && caption ? (
          <p className="pointer-events-none absolute inset-x-4 bottom-6 flex justify-center">
            <span className="max-w-full whitespace-pre-line rounded-control bg-scrim px-3 py-1 text-center text-body font-semibold text-ink">
              {caption}
            </span>
          </p>
        ) : null}
      </>
    );
  }

  const media = !locked && status !== "failed";

  return (
    <div className="min-h-dvh bg-canvas lg:flex lg:h-dvh lg:overflow-hidden">
      <section aria-label="Player" className="ring-cursor relative flex min-w-0 flex-col lg:flex-1">
        <Link href="/" aria-label="Swoon, home" className="flex h-14 w-fit items-center px-5 text-ink lg:absolute lg:left-1 lg:top-2 lg:z-10">
          <Logo className="block h-7 w-auto" />
        </Link>
        <div className="flex min-h-0 flex-1 flex-col px-4 pb-4 lg:px-10 lg:pb-6 lg:pt-14">
          <div className="player-stage min-h-0 flex-1">
            <div className="player-column mx-auto">
              <div
                ref={boxRef}
                className="relative aspect-[9/16] w-full overflow-hidden rounded-thumb bg-surface [&:fullscreen]:aspect-auto [&:fullscreen]:h-full [&:fullscreen]:rounded-none [&:fullscreen_video]:object-contain"
              >
                {picture}
              </div>
              <div className="pt-3">
                <input
                  type="range"
                  min={0}
                  max={duration || 1}
                  step={0.1}
                  value={Math.min(time, duration)}
                  disabled={!media}
                  onChange={(event) => {
                    const seconds = Number(event.target.value);
                    if (videoRef.current) videoRef.current.currentTime = seconds;
                    setTime(seconds);
                  }}
                  aria-label="Seek"
                  aria-valuetext={`${formatClock(time)} of ${formatClock(duration)}`}
                  style={{ "--progress": `${progress}%` } as CSSProperties}
                  className="scrubber w-full"
                />
                <div className="flex items-center gap-0.5">
                  <ControlButton
                    label={previous ? `Previous episode: ${episodeTitle(previous)}` : "Previous episode"}
                    onClick={() => previous && goTo(previous)}
                    disabled={!previous}
                  >
                    <SkipBack aria-hidden className="size-4" />
                  </ControlButton>
                  <ControlButton label={playing ? "Pause" : "Play"} onClick={togglePlay} disabled={!media}>
                    {playing ? <Pause aria-hidden className="size-5 fill-current" /> : <Play aria-hidden className="size-5 fill-current" />}
                  </ControlButton>
                  <ControlButton
                    label={next ? `Next episode: ${episodeTitle(next)}` : "Next episode"}
                    onClick={() => next && goTo(next)}
                    disabled={!next || episodeAccess(series, next) === "upcoming"}
                  >
                    <SkipForward aria-hidden className="size-4" />
                  </ControlButton>
                  <span className="tabular whitespace-nowrap px-1 text-badge text-ink">
                    {formatClock(time)} / {formatClock(duration)}
                  </span>
                  <span className="flex-1" />
                  <ControlButton label={muted ? "Unmute" : "Mute"} onClick={() => setMuted((value) => !value)} disabled={!media}>
                    {muted ? <VolumeX aria-hidden className="size-4" /> : <Volume2 aria-hidden className="size-4" />}
                  </ControlButton>
                  <ControlButton label="Captions" pressed={captionsOn} onClick={() => setCaptionsOn((value) => !value)} disabled={!media}>
                    <Captions aria-hidden className="size-4" />
                  </ControlButton>
                  <ControlButton label="Fullscreen" onClick={toggleFullscreen} disabled={!media}>
                    <Maximize aria-hidden className="size-4" />
                  </ControlButton>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <aside aria-label="Episodes" className="border-t border-line bg-surface lg:w-[min(420px,34vw)] lg:shrink-0 lg:overflow-y-auto lg:border-l lg:border-t-0">
        <EpisodeRail series={series} episode={episode} playing={playing} onSelect={goTo} />
      </aside>
    </div>
  );
}
