"use client";

import { useEffect, useRef } from "react";
import { Pause, Play, Volume2, VolumeX, Radio } from "lucide-react";
import { FrogMascot } from "@/components/mascot/FrogMascot";
import { useApp } from "@/lib/store";
import { cn } from "@/lib/cn";

export const STATIONS = [
  { id: "jfKfPfyJRdk", name: "Lofi beat for coding", tag: "chill" },
  { id: "4xDzrJKXOOY", name: "Night drive", tag: "synth" },
  { id: "5yx6BWlEVcY", name: "Jazzy afternoon", tag: "jazz" },
] as const;

export function FrogFiCard() {
  const audio = useApp((s) => s.audio);
  const setAudio = useApp((s) => s.setAudio);
  const frame = useRef<HTMLIFrameElement>(null);

  const station = STATIONS.find((s) => s.id === audio.stationId) ?? STATIONS[0];

  const send = (func: string, args: unknown = "") => {
    frame.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "*",
    );
  };

  useEffect(() => {
    if (!audio.started) return;
    const timer = window.setTimeout(() => {
      send(audio.playing ? "playVideo" : "pauseVideo");
    }, 260);
    return () => window.clearTimeout(timer);
  }, [audio.playing, audio.started]);

  useEffect(() => {
    if (!audio.started) return;
    send("setVolume", audio.volume);
  }, [audio.volume, audio.started]);

  const toggle = () => {
    if (!audio.started) setAudio({ started: true, playing: true });
    else setAudio({ playing: !audio.playing });
  };

  return (
    <div className="border-t border-line px-2.5 pb-2 pt-2.5">
      <div className="mb-2 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-ink-faint">
          <Radio className="size-3" strokeWidth={2} />
          Frog-Fi
        </span>
        <span
          className={cn(
            "flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider",
            audio.playing ? "text-accent" : "text-ink-faint",
          )}
        >
          <span
            className={cn(
              "size-1.5 rounded-full",
              audio.playing ? "animate-pulse bg-accent" : "bg-ink-faint",
            )}
          />
          {audio.playing ? "live" : "idle"}
        </span>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-[2px] border border-line bg-sunken">
        <iframe
          ref={frame}
          key={station.id}
          title={`Frog-Fi — ${station.name}`}
          src={`https://www.youtube.com/embed/${station.id}?enablejsapi=1&autoplay=0&controls=0&modestbranding=1&rel=0&playsinline=1&mute=1`}
          allow="autoplay; encrypted-media; picture-in-picture"
          onLoad={() => {
            if (!audio.started) return;
            send("setVolume", audio.volume);
            send(audio.playing ? "playVideo" : "pauseVideo");
          }}
          className="absolute inset-0 size-full"
        />

        {!audio.started && (
          <button
            type="button"
            onClick={toggle}
            className="group absolute inset-0 grid place-items-center bg-sunken/96 backdrop-blur-[2px]"
          >
            <span className="flex flex-col items-center gap-1.5">
              <span className="grid size-9 place-items-center rounded-full border border-accent/40 bg-accent/15 text-accent transition-transform group-hover:scale-105">
                <Play className="size-4 translate-x-[1px]" strokeWidth={2} />
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-dim">
                putar radio
              </span>
            </span>
          </button>
        )}

        <div className="pointer-events-none absolute bottom-1 left-1.5 flex items-center gap-1 rounded-[2px] bg-sunken/80 px-1 py-0.5">
          <FrogMascot size={10} animated={false} />
          <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-ink-muted">
            lofi girl
          </span>
        </div>
      </div>

      <p className="mt-1.5 truncate text-[11.5px] text-ink-dim">{station.name}</p>

      <div className="mt-1.5 flex items-center gap-1.5">
        <button
          type="button"
          onClick={toggle}
          aria-label={audio.playing ? "Jeda radio" : "Putar radio"}
          className="grid size-6 shrink-0 place-items-center rounded-[2px] bg-raised text-ink transition-colors hover:bg-hover"
        >
          {audio.playing ? (
            <Pause className="size-3" strokeWidth={2.5} />
          ) : (
            <Play className="size-3 translate-x-[1px]" strokeWidth={2.5} />
          )}
        </button>

        <button
          type="button"
          aria-label={audio.volume === 0 ? "Nyalakan suara" : "Bisukan"}
          onClick={() => setAudio({ volume: audio.volume === 0 ? 55 : 0 })}
          className="grid size-6 shrink-0 place-items-center rounded-[2px] text-ink-faint transition-colors hover:text-ink"
        >
          {audio.volume === 0 ? (
            <VolumeX className="size-3.5" strokeWidth={1.75} />
          ) : (
            <Volume2 className="size-3.5" strokeWidth={1.75} />
          )}
        </button>

        <input
          type="range"
          min={0}
          max={100}
          value={audio.volume}
          onChange={(event) => setAudio({ volume: Number(event.target.value) })}
          aria-label="Volume radio"
          className="h-1 w-full cursor-pointer appearance-none rounded-full bg-raised accent-[var(--green)]"
        />
      </div>

      <div className="mt-2 flex flex-wrap gap-1">
        {STATIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setAudio({ stationId: item.id, started: false, playing: false })}
            className={cn(
              "rounded-[2px] border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
              item.id === station.id
                ? "border-accent/40 bg-accent/10 text-accent"
                : "border-line text-ink-faint hover:bg-raised hover:text-ink-dim",
            )}
          >
            {item.tag}
          </button>
        ))}
      </div>
    </div>
  );
}
