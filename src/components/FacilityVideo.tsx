"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

type FacilityVideoProps = {
  className?: string;
  ariaLabel?: string;
};

export function FacilityVideo({
  className = "aspect-[4/3] w-full object-cover",
  ariaLabel = "Inside the VezeWire manufacturing facility",
}: FacilityVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onVolumeChange = () => setMuted(video.muted || video.volume === 0);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    video.addEventListener("volumechange", onVolumeChange);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("volumechange", onVolumeChange);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) {
      video.volume = 1;
    }
    setMuted(video.muted);
  };

  return (
    <div className="group relative w-full overflow-hidden rounded-lg border border-border-strong">
      <video
        ref={videoRef}
        src="/assets/facility-masks.mp4"
        className={className}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={ariaLabel}
      />

      <div className="absolute bottom-3 left-3 flex items-center gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-strong bg-background/80 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
          aria-label={playing ? "Pause video" : "Play video"}
        >
          {playing ? (
            <Pause className="h-4 w-4" fill="currentColor" />
          ) : (
            <Play className="h-4 w-4" fill="currentColor" />
          )}
        </button>

        <button
          type="button"
          onClick={toggleMute}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border-strong bg-background/80 text-foreground backdrop-blur-sm transition hover:border-primary hover:text-primary"
          aria-label={muted ? "Unmute video" : "Mute video"}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  );
}
