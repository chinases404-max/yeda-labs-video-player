import { RefObject, useCallback, useEffect, useState } from "react";

export function usePlayerControls(
    videoRef: RefObject<HTMLVideoElement>
) {
    const [playing, setPlaying] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const onPlay = () => setPlaying(true);
        const onPause = () => setPlaying(false);
        const onEnded = () => setPlaying(false);

        video.addEventListener("play", onPlay);
        video.addEventListener("pause", onPause);
        video.addEventListener("ended", onEnded);

        return () => {
            video.removeEventListener("play", onPlay);
            video.removeEventListener("pause", onPause);
            video.removeEventListener("ended", onEnded);
        };
    }, [videoRef]);

    const togglePlay = useCallback(async () => {
        const video = videoRef.current;
        if (!video) return;

        if (video.paused) {
            try {
                await video.play();
            } catch {
                setPlaying(false);
            }
            return;
        }

        video.pause();
    }, [videoRef]);

    const seek = useCallback(
        (time: number) => {
            const video = videoRef.current;
            if (!video) return;

            const safeDuration =
                Number.isFinite(video.duration) && video.duration > 0
                    ? video.duration
                    : Number.MAX_SAFE_INTEGER;

            const clamped = Math.max(0, Math.min(time, safeDuration));
            video.currentTime = clamped;
        },
        [videoRef]
    );

    return {
        playing,
        togglePlay,
        seek,
    };
}